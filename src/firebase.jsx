import { initializeApp } from 'firebase/app'
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut } from 'firebase/auth'
import { getDatabase, ref, set, get } from 'firebase/database'

// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBY20EsgR6d511S4bpdXIovDUX4AFig0T8",
  authDomain: "spsb-9c32c.firebaseapp.com",
  databaseURL: "https://spsb-9c32c-default-rtdb.firebaseio.com",
  projectId: "spsb-9c32c",
  storageBucket: "spsb-9c32c.firebasestorage.app",
  messagingSenderId: "1020938830126",
  appId: "1:1020938830126:web:509da8b116215a39fd3abf",
  measurementId: "G-MJDCR8PY14"
}

const app = initializeApp(firebaseConfig)
export const auth = getAuth(app)
const rtdb = getDatabase(app)

// Create auth user and store profile under Realtime DB: students/{uid}
export async function signUpStudent({ fullName, email, password }) {
  const trimmedEmail = email.trim()
  const trimmedName = fullName.trim()
  const cred = await createUserWithEmailAndPassword(auth, trimmedEmail, password)
  const user = cred.user

  const studentRef = ref(rtdb, `students/${user.uid}`)
  await set(studentRef, {
    uid: user.uid,
    email: trimmedEmail,
    fullName: trimmedName,
    role: 'student',
    createdAt: new Date().toISOString(),
  })

  return user
}
export async function signUpAdmin({ fullName, email, password }) {
  const trimmedEmail = email.trim()
  const trimmedName = fullName.trim()
  const cred = await createUserWithEmailAndPassword(auth, trimmedEmail, password)
  const user = cred.user

  const adminRef = ref(rtdb, `admins/${user.uid}`)
  await set(adminRef, {
    uid: user.uid,
    email: trimmedEmail,
    fullName: trimmedName,
    role: 'admin',
    createdAt: new Date().toISOString(),
  })

  return user
}
export async function signInStudent({ email, password }) {
  const trimmedEmail = email.trim()
  const cred = await signInWithEmailAndPassword(auth, trimmedEmail, password)
  return cred.user
}

export async function getStudentProfile(uid) {
  const snap = await get(ref(rtdb, `students/${uid}`))
  return snap.exists() ? snap.val() : null
}

export async function signInAdmin({ email, password }) {
  const trimmedEmail = email.trim()
  const cred = await signInWithEmailAndPassword(auth, trimmedEmail, password)
  return cred.user
}

export async function getAdminProfile(uid) {
  const snap = await get(ref(rtdb, `admins/${uid}`))
  return snap.exists() ? snap.val() : null
}

export async function logout() {
  await signOut(auth)
}
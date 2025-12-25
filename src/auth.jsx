import { createContext, useContext, useEffect, useState } from 'react'
import { onAuthStateChanged } from 'firebase/auth'
import { auth, getStudentProfile, getAdminProfile } from './firebase.jsx'

const AuthContext = createContext({ user: null, profile: null, role: null, loading: true })

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [profile, setProfile] = useState(null)
  const [role, setRole] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        // Check if user is a student
        const studentData = await getStudentProfile(currentUser.uid)
        if (studentData) {
          setUser(currentUser)
          setProfile(studentData)
          setRole('student')
          setLoading(false)
          return
        }
        
        // Check if user is an admin
        const adminData = await getAdminProfile(currentUser.uid)
        if (adminData) {
          setUser(currentUser)
          setProfile(adminData)
          setRole('admin')
          setLoading(false)
          return
        }
        
        // User authenticated but no profile - sign them out
        await auth.signOut()
        setUser(null)
        setProfile(null)
        setRole(null)
      } else {
        setUser(null)
        setProfile(null)
        setRole(null)
      }
      setLoading(false)
    })

    return () => unsub()
  }, [])

  return (
    <AuthContext.Provider value={{ user, profile, role, loading }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}

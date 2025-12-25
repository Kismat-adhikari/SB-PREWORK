# Admin Account Setup

To create an admin account in Firebase:

## Option 1: Manual Creation via Firebase Console

1. Go to Firebase Console: https://console.firebase.google.com
2. Select your project: `spsb-9c32c`
3. Go to **Authentication** → **Users** → **Add User**
   - Email: `admin@school.com`
   - Password: `Admin@123` (or your choice)
   - Click **Add User**
4. Copy the **User UID** from the created user
5. Go to **Realtime Database**
6. Click the `+` icon next to the root
7. Create this structure:
   ```
   admins/
     {USER_UID}/
       uid: "{USER_UID}"
       email: "admin@school.com"
       fullName: "System Administrator"
       role: "admin"
       createdAt: "2025-12-25T00:00:00.000Z"
   ```

## Option 2: Use This Test Account

If you've already created a Firebase auth user, here's the data structure:

**Firebase Authentication:**
- Email: `admin@school.com`
- Password: `Admin@123`

**Realtime Database Path:** `admins/{uid}`
```json
{
  "uid": "YOUR_USER_UID_HERE",
  "email": "admin@school.com",
  "fullName": "System Administrator",
  "role": "admin",
  "createdAt": "2025-12-25T00:00:00.000Z"
}
```

## Login

After creating the account:
1. Go to http://localhost:5173
2. Click **Admin** link in the navbar
3. Login with: `admin@school.com` / `Admin@123`
4. You'll be redirected to the Admin Dashboard

# 🚀 Complete Setup & Run Instructions

## Step 1: Open PowerShell and Navigate to Project

```powershell
cd d:\alumini1
```

## Step 2: Install Backend Dependencies

```powershell
cd server
npm install
```

Expected output: `added XXX packages in X.XXs`

## Step 3: Install Frontend Dependencies

```powershell
cd ..\client
npm install
```

Expected output: `added XXX packages in X.XXs`

## Step 4: Go Back to Root and Setup MongoDB

**Option A: Use MongoDB Atlas (Cloud - Recommended)**
1. Go to https://www.mongodb.com/cloud/atlas
2. Create free account & cluster
3. Copy connection string
4. Update `.env` file in server folder:

```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/alumni-portal
```

**Option B: Use Local MongoDB**
```powershell
# If you have MongoDB installed, start it with:
mongod
```

## Step 5: Configure Environment Variables

### Server (d:\alumini1\server\.env)
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/alumni-portal
JWT_SECRET=your_super_secret_jwt_key_min_32_characters_long
JWT_EXPIRE=7d
CLIENT_URL=http://localhost:3000
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-specific-password
CLOUDINARY_NAME=your-cloudinary-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret
```

### Client (d:\alumini1\client\.env)
```env
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_SOCKET_URL=http://localhost:5000
```

## Step 6: Seed Test Data (Optional)

```powershell
cd d:\alumini1\server
node seed.js
```

This creates 3 test users, 3 posts, and 3 jobs:
- john@alumni.com
- sarah@alumni.com
- michael@alumni.com

All with password: `password123`

## Step 7: Start the Application

**Open 2 PowerShell Windows:**

### Window 1 - Backend Server
```powershell
cd d:\alumini1\server
npm run dev
```

Wait for: `Alumni Portal Server running on port 5000` ✅

### Window 2 - Frontend
```powershell
cd d:\alumini1\client
npm start
```

Wait for browser to open at `http://localhost:3000`

## Step 8: Test the Application

1. **Register** - Create new account or use test account
2. **Login** - with email & password
3. **Home** - Create a post, like posts
4. **Profile** - Edit your profile info
5. **Jobs** - View jobs and apply
6. **Connections** - Send connection requests
7. **Messages** - Send messages (if you have connections)

---

## 🐛 Troubleshooting

### Port 5000 Already in Use
```powershell
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

### MongoDB Connection Error
- Check MONGODB_URI in .env
- Ensure MongoDB is running or Atlas connection is correct

### npm install Errors
```powershell
# Clear npm cache
npm cache clean --force

# Delete node_modules
rmdir node_modules -r -fo

# Reinstall
npm install
```

### Port 3000 Already in Use
```powershell
# Or change in client, kill the process using:
taskkill /PID <PID> /F
```

### Socket.io Not Connecting
- Check browser console (F12)
- Verify REACT_APP_SOCKET_URL is correct
- Ensure backend is running

---

## 📊 API Testing

Test API endpoints with Postman or Thunder Client:

**Base URL:** `http://localhost:5000/api`

### Register
```
POST /auth/register
{
  "firstName": "Test",
  "lastName": "User",
  "email": "test@example.com",
  "password": "password123",
  "confirmPassword": "password123"
}
```

### Login
```
POST /auth/login
{
  "email": "john@alumni.com",
  "password": "password123"
}
```

Response includes: `token` (use in Authorization header)

### Get Posts
```
GET /posts
Headers: Authorization: Bearer <token>
```

---

## 📁 Project Structure After Setup

```
d:\alumini1\
├── server/
│   ├── node_modules/          (created after npm install)
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── utils/
│   ├── server.js
│   ├── seed.js
│   ├── package.json
│   └── .env
│
├── client/
│   ├── node_modules/          (created after npm install)
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── .env
│
├── README.md
└── SETUP_GUIDE.md
```

---

## ✅ Success Checklist

- [ ] npm install completed for both server and client
- [ ] .env files configured for both server and client
- [ ] MongoDB connected (local or Atlas)
- [ ] Backend running on port 5000
- [ ] Frontend running on port 3000
- [ ] Can register new account
- [ ] Can login successfully
- [ ] Dashboard loads after login
- [ ] Can create posts
- [ ] Can see navbar navigation

---

## 🎉 You're All Set!

The Alumni Portal is now ready to use. Start building and customizing! 🚀

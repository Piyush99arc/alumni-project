# Project Setup Guide

## Quick Start

### 1. Install Dependencies

#### Backend
```bash
cd server
npm install
```

#### Frontend
```bash
cd client
npm install
```

### 2. Configure Environment Variables

#### Backend (.env)
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/alumni-portal
JWT_SECRET=your_super_secret_key_min_32_characters
JWT_EXPIRE=7d
CLIENT_URL=http://localhost:3000
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-password
CLOUDINARY_NAME=your-cloudinary-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret
```

#### Frontend (.env)
```env
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_SOCKET_URL=http://localhost:5000
```

### 3. Start MongoDB

Option A: Local MongoDB
```bash
mongod
```

Option B: MongoDB Atlas
- Create cluster on mongodb.com
- Get connection string
- Update MONGODB_URI in .env

### 4. Run Applications

#### Terminal 1 - Backend
```bash
cd server
npm run dev
```

#### Terminal 2 - Frontend
```bash
cd client
npm start
```

### 5. Access Application

- Frontend: http://localhost:3000
- Backend API: http://localhost:5000/api
- Health Check: http://localhost:5000/health

## Testing the Application

### Create Test Account
1. Go to Register page
2. Fill in details (First Name, Last Name, Email, Password)
3. Submit

### Test Features
1. **Create Post** - Navigate to Home, write in textarea, click Post
2. **Like Post** - Click thumbs up button
3. **Update Profile** - Go to Profile, click Edit Profile
4. **Connect** - Go to Connections, click Discover tab
5. **Send Message** - Go to Messages, select conversation
6. **Post Job** - Go to Jobs, click Post a Job
7. **Apply Job** - Click Apply Now on any job

## File Structure

### Backend Files
- `server.js` - Main entry point with routes and Socket.io
- `package.json` - Dependencies
- `.env` - Environment configuration
- `models/` - Database schemas (User, Post, Job, Connection, Message)
- `controllers/` - Business logic (auth, users, posts, jobs, connections, messages)
- `routes/` - API endpoints
- `middleware/` - Authentication and error handling
- `utils/` - Helper functions (JWT, email, etc.)

### Frontend Files
- `src/App.js` - Main React component with routing
- `src/index.js` - Entry point
- `src/pages/` - Page components (Login, Home, Profile, etc.)
- `src/components/` - Reusable components (Navbar)
- `src/services/` - API calls and Socket.io integration
- `src/utils/` - Helper functions
- `.env` - API configuration

## Common Issues & Solutions

### MongoDB Connection Error
- Check MONGODB_URI in .env
- Ensure MongoDB is running
- Check IP whitelist if using Atlas

### Port Already in Use
```bash
# Kill process on port 5000 (Windows)
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux
lsof -i :5000
kill -9 <PID>
```

### CORS Errors
- Check CLIENT_URL in backend .env
- Verify REACT_APP_API_URL in frontend .env

### Socket.io Not Connecting
- Check REACT_APP_SOCKET_URL in frontend .env
- Ensure backend server is running
- Check browser console for errors

## Scripts

### Backend
- `npm start` - Run production server
- `npm run dev` - Run development server with nodemon

### Frontend
- `npm start` - Start development server
- `npm run build` - Build for production
- `npm test` - Run tests

## Next Steps

1. **Customize Styling** - Modify CSS files in `pages/` and `styles/`
2. **Add More Features** - Create new routes, pages, and components
3. **Deploy** - Set up on Heroku, Vercel, or your preferred platform
4. **Database** - Use MongoDB Atlas for cloud database
5. **Email** - Configure Gmail/SendGrid for notifications
6. **File Storage** - Set up Cloudinary for image uploads

## Resources

- Express.js Docs: https://expressjs.com
- MongoDB Docs: https://docs.mongodb.com
- React Docs: https://react.dev
- Socket.io Docs: https://socket.io/docs
- JWT Docs: https://jwt.io

---

**Enjoy building your Alumni Portal! 🚀**

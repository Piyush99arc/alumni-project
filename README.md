# Alumni Networking Portal

A full-stack social networking application designed for alumni to connect, share opportunities, and maintain relationships post-graduation.

## 🚀 Features

### User Management
- User registration and authentication with JWT
- Profile creation and customization
- User search and discovery
- Education and work experience tracking

### Social Features
- Create and share posts with visibility controls
- Like and comment on posts
- Real-time messaging between users
- Connection requests and management
- Real-time notifications via Socket.io

### Job Portal
- Post and browse job opportunities
- Advanced job filtering by company, location, and type
- Apply for jobs directly through the platform
- Track job applications

### Real-time Communication
- Socket.io integration for instant messaging
- Real-time notifications for connection requests
- Typing indicators
- Message history

## 📋 Project Structure

```
alumni-portal/
├── server/                 # Backend (Node.js/Express)
│   ├── controllers/        # Business logic
│   ├── middleware/         # Authentication & error handling
│   ├── models/            # MongoDB schemas
│   ├── routes/            # API endpoints
│   ├── utils/             # Helper functions
│   ├── config/            # Configuration files
│   ├── server.js          # Main server file
│   ├── package.json       # Backend dependencies
│   └── .env              # Environment variables
│
└── client/                # Frontend (React)
    ├── public/            # Static files
    ├── src/
    │   ├── components/    # Reusable components
    │   ├── pages/         # Page components
    │   ├── services/      # API calls & Socket.io
    │   ├── styles/        # CSS files
    │   ├── utils/         # Helper functions
    │   ├── App.js         # Main app component
    │   └── index.js       # Entry point
    ├── package.json       # Frontend dependencies
    └── .env              # Environment variables
```

## 🛠️ Tech Stack

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT (jsonwebtoken)
- **Real-time**: Socket.io
- **Password**: bcryptjs
- **Validation**: express-validator
- **Email**: Nodemailer
- **File Upload**: Multer, Cloudinary

### Frontend
- **Library**: React 18
- **Routing**: React Router v6
- **HTTP Client**: Axios
- **Real-time**: Socket.io-client
- **Icons**: React Icons
- **Date Handling**: date-fns

## 📦 Installation

### Prerequisites
- Node.js (v14+)
- MongoDB (local or Atlas)
- npm or yarn

### Backend Setup

1. **Navigate to server directory**
   ```bash
   cd server
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   Create `.env` file in server folder:
   ```env
   PORT=5000
   NODE_ENV=development
   MONGODB_URI=mongodb://localhost:27017/alumni-portal
   JWT_SECRET=your_super_secret_jwt_key_min_32_chars
   JWT_EXPIRE=7d
   CLIENT_URL=http://localhost:3000
   EMAIL_USER=your-email@gmail.com
   EMAIL_PASSWORD=your-app-password
   CLOUDINARY_NAME=your-name
   CLOUDINARY_API_KEY=your-key
   CLOUDINARY_API_SECRET=your-secret
   ```

4. **Start the server**
   ```bash
   npm run dev
   ```
   Server runs on `http://localhost:5000`

### Frontend Setup

1. **Navigate to client directory**
   ```bash
   cd client
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   Create `.env` file in client folder:
   ```env
   REACT_APP_API_URL=http://localhost:5000/api
   REACT_APP_SOCKET_URL=http://localhost:5000
   ```

4. **Start the development server**
   ```bash
   npm start
   ```
   App opens at `http://localhost:3000`

## 🔗 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user
- `POST /api/auth/forgot-password` - Request password reset
- `POST /api/auth/reset-password` - Reset password

### Users
- `GET /api/users/profile` - Get current user profile
- `PUT /api/users/profile` - Update user profile
- `GET /api/users/all` - Get all users (paginated)
- `GET /api/users/:userId` - Get user by ID
- `GET /api/users/search?query=` - Search users
- `POST /api/users/experience` - Add work experience
- `POST /api/users/education` - Add education

### Posts
- `POST /api/posts` - Create post
- `GET /api/posts` - Get all posts (paginated)
- `GET /api/posts/:postId` - Get post by ID
- `PUT /api/posts/:postId` - Update post
- `DELETE /api/posts/:postId` - Delete post
- `POST /api/posts/:postId/like` - Like/unlike post
- `POST /api/posts/:postId/comment` - Add comment
- `DELETE /api/posts/:postId/comment/:commentId` - Delete comment

### Jobs
- `POST /api/jobs` - Post job
- `GET /api/jobs` - Get all jobs (paginated, filterable)
- `GET /api/jobs/:jobId` - Get job by ID
- `PUT /api/jobs/:jobId` - Update job
- `DELETE /api/jobs/:jobId` - Delete job
- `POST /api/jobs/:jobId/apply` - Apply for job

### Connections
- `POST /api/connections/send` - Send connection request
- `POST /api/connections/accept` - Accept request
- `POST /api/connections/reject` - Reject request
- `DELETE /api/connections/:connectionId` - Remove connection
- `GET /api/connections/:userId` - Get user connections
- `GET /api/connections/requests` - Get pending requests

### Messages
- `POST /api/messages/send` - Send message
- `GET /api/messages/:userId` - Get messages with user
- `GET /api/messages/conversations` - Get all conversations
- `PUT /api/messages/:messageId/read` - Mark message as read
- `DELETE /api/messages/:messageId` - Delete message

## 🔐 Authentication

The app uses JWT for authentication. Tokens are stored in `localStorage` and sent with every API request via the Authorization header:

```
Authorization: Bearer <token>
```

Protected routes require a valid token.

## 🔄 Real-time Features

Socket.io enables real-time communication:

### Events
- `user_online` - User comes online
- `send_message` - Send private message
- `receive_message` - Receive private message
- `typing` - User typing indicator
- `connection_request` - Send connection request
- `new_connection_request` - Receive connection request
- `send_notification` - Send notification
- `receive_notification` - Receive notification

## 📦 Database Models

### User
- Personal info, profile, skills
- Education and experience
- Social links
- Connections list
- Password hashing with bcrypt

### Post
- Author reference
- Content and images
- Likes and comments
- Visibility controls
- Timestamps

### Job
- Job details and requirements
- Company information
- Application tracking
- Salary information
- Skills required

### Message
- Sender and recipient
- Message content
- Read status
- Timestamps

### Connection
- User relationships
- Status (pending/connected)
- Request tracking

## 🎨 UI Features

- Responsive design (mobile, tablet, desktop)
- Clean, modern interface
- Dark-compatible color scheme
- Loading states and error handling
- Form validation
- Toast notifications

## 🚀 Deployment

### Backend Deployment (Heroku/Railway)
1. Create MongoDB Atlas cluster
2. Set environment variables on platform
3. Deploy Docker container or direct from Git

### Frontend Deployment (Vercel/Netlify)
1. Build the React app: `npm run build`
2. Deploy the build folder
3. Configure environment variables
4. Set up continuous deployment from Git

## 📝 Future Enhancements

- [ ] Video calling via WebRTC
- [ ] File sharing and storage
- [ ] Advanced search filters
- [ ] Notifications preferences
- [ ] User blocking
- [ ] Post sharing and reposting
- [ ] Alumni events calendar
- [ ] Recommendation system
- [ ] Admin dashboard
- [ ] Analytics and stats

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a pull request

## 📄 License

This project is licensed under the MIT License.

## 👥 Team

Alumni Portal is built with ❤️ for the alumni community.

## 📞 Support

For issues or questions, please open an issue on GitHub.

---

**Happy Connecting! 🎓**

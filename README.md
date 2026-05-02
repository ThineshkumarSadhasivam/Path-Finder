# 🌟 Path Finder - Mentoring System

A comprehensive project mentoring platform designed to facilitate effective mentor-mentee relationships and project management. Built with the MERN stack and featuring a modern, human-made UI design.

## 📋 Table of Contents

- [Features](#-features)
- [Technology Stack](#-technology-stack)
- [Installation](#-installation)
- [Environment Setup](#-environment-setup)
- [Available Scripts](#-available-scripts)
- [User Roles & Permissions](#-user-roles--permissions)
- [API Endpoints](#-api-endpoints)
- [Project Structure](#-project-structure)
- [Test Users](#-test-users)
- [Contributing](#-contributing)
- [License](#-license)

## ✨ Features

### 🎯 Core Functionality
- **Role-based Access Control**: Student, Mentor, and Coordinator roles
- **Project Management**: Create, assign, and track projects
- **Mentor-Mentee Relationships**: Dynamic pairing and management
- **Real-time Updates**: Live project progress tracking
- **Discussion System**: Comment and feedback threads
- **Task Management**: Break down projects into manageable tasks

### 🎨 UI/UX Features
- **Modern Light Theme**: Warm, human-made aesthetic with organic design
- **Responsive Design**: Works seamlessly on all devices
- **Intuitive Navigation**: Clean sidebar with role-based menus
- **Professional Dashboard**: Role-specific dashboards with relevant metrics
- **Smooth Animations**: Subtle transitions and micro-interactions

### 🔐 Security Features
- **JWT Authentication**: Secure token-based authentication
- **Role-based Authorization**: Proper access control for different user types
- **Input Validation**: Comprehensive form validation and sanitization
- **Secure API Endpoints**: Protected routes with middleware

## 🛠 Technology Stack

### Frontend
- **React 18**: Modern React with hooks and functional components
- **React Router**: Client-side routing
- **Axios**: HTTP client for API calls
- **Vite**: Fast development build tool
- **CSS3**: Custom CSS with design tokens and organic styling

### Backend
- **Node.js**: JavaScript runtime
- **Express.js**: Web framework
- **MongoDB**: NoSQL database
- **Mongoose**: MongoDB object modeling
- **JWT**: Authentication tokens
- **bcryptjs**: Password hashing

## 🚀 Installation

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- MongoDB (local or cloud instance)

### Step 1: Clone the Repository
```bash
git clone <repository-url>
cd FSD-Project-mentoring-system-master
```

### Step 2: Install Dependencies
```bash
# Install backend dependencies
npm install

# Install frontend dependencies
cd frontend
npm install
```

### Step 3: Environment Setup
Create a `.env` file in the root directory with the following variables:

```env
# Database Configuration
MONGODB_URI=mongodb://localhost:27017/path-finder

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-here
JWT_EXPIRE=30d

# Server Configuration
PORT=5000
NODE_ENV=development
```

### Step 4: Start MongoDB
```bash
# For local MongoDB installation
mongod

# Or use MongoDB Atlas for cloud database
```

### Step 5: Run the Application
```bash
# Start the backend server
npm start

# Start the frontend development server (in a new terminal)
cd frontend
npm run dev
```

The application will be available at:
- Frontend: http://localhost:5173
- Backend API: http://localhost:5000

## 📝 Available Scripts

### Backend Scripts
```bash
npm start          # Start production server
npm run dev        # Start development server with nodemon
npm test           # Run tests
```

### Frontend Scripts
```bash
npm run dev        # Start development server
npm run build      # Build for production
npm run preview    # Preview production build
npm run lint       # Run ESLint
```

## 👥 User Roles & Permissions

### 🎓 Student
- View assigned projects
- Track project progress
- Submit updates and comments
- View project details and tasks
- Interact with assigned mentors

### 👨‍🏫 Mentor
- View assigned projects
- Manage mentee relationships
- Add/remove mentees from projects
- Track student progress
- Provide feedback and guidance

### 📋 Coordinator
- Create and manage projects
- Assign mentors to projects
- View system-wide statistics
- Manage user accounts
- Oversee all project activities

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/users` - Get all users (coordinator/mentor only)

### Projects
- `GET /api/projects` - Get user projects
- `POST /api/projects` - Create project (coordinator only)
- `GET /api/projects/:id` - Get project details
- `PUT /api/projects/:id/assign-students` - Assign students to project (mentor only)

### Mentor-Mentee Management
- `GET /api/mentees` - Get mentor's mentees
- `POST /api/mentees/add` - Add mentee to mentor
- `DELETE /api/mentees/:studentId` - Remove mentee
- `GET /api/mentees/available` - Get available students

### Tasks
- `GET /api/tasks/:projectId` - Get project tasks
- `POST /api/tasks` - Create task
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task

## 📁 Project Structure

```
FSD-Project-mentoring-system-master/
├── backend/
│   ├── controllers/          # Route controllers
│   ├── models/              # Database models
│   ├── routes/              # API routes
│   ├── middleware/          # Custom middleware
│   ├── utils/               # Utility functions
│   └── server.js            # Server entry point
├── frontend/
│   ├── public/              # Static assets
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── pages/           # Page components
│   │   ├── context/         # React context
│   │   ├── index.css        # Global styles
│   │   └── App.jsx          # Main App component
│   └── package.json
├── .env                     # Environment variables
├── package.json             # Backend dependencies
└── README.md               # This file
```

## 🧪 Test Users

The system includes pre-configured test users for demonstration:

### Coordinator
- **Email**: coordinator@test.com
- **Password**: password123
- **Role**: coordinator

### Mentor
- **Email**: mentor@test.com
- **Password**: password123
- **Role**: mentor

### Students
- **Email**: student1@test.com
- **Password**: password123
- **Email**: student2@test.com
- **Password**: password123
- **Email**: student3@test.com
- **Password**: password123

## 🎨 Design System

The application features a modern, human-made light theme with:

- **Color Palette**: Warm grays, soft whites, and natural accents
- **Typography**: Clean, readable fonts with proper hierarchy
- **Spacing**: Generous padding and margins for breathability
- **Border Radius**: Organic, rounded corners for soft appearance
- **Shadows**: Subtle, warm-toned shadows for depth
- **Transitions**: Smooth, natural animations

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines
- Follow the existing code style and conventions
- Write meaningful commit messages
- Test your changes thoroughly
- Update documentation as needed

## 🐛 Troubleshooting

### Common Issues

#### MongoDB Connection Error
```bash
Error: connect ECONNREFUSED 127.0.0.1:27017
```
**Solution**: Ensure MongoDB is running and the connection string is correct.

#### JWT Token Issues
```bash
Error: jwt malformed
```
**Solution**: Clear browser localStorage and log in again.

#### Port Already in Use
```bash
Error: listen EADDRINUSE :::5000
```
**Solution**: Change the PORT in .env file or kill the process using the port.

### Debug Mode
For development, you can enable debug logging by setting:
```env
NODE_ENV=development
DEBUG=app:*
```

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- React team for the amazing framework
- MongoDB for the flexible database solution
- The open-source community for valuable tools and libraries

## 📞 Support

For support, please contact the development team or open an issue in the repository.

---

**Path Finder** - Guiding mentors and mentees toward success! 🚀

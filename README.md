# Community Website

A full-stack web application for community management, featuring event management, gallery, admin dashboard, and committee member management. Built with React (TypeScript) frontend and Node.js/Express backend with MongoDB database.

## 🚀 Features

- **Public Features:**
  - Home page with community information
  - About page with community details
  - Events listing and registration
  - Photo gallery with organized collections
  - Contact information

- **Admin Features:**
  - Secure admin authentication
  - Real-time dashboard with analytics
  - Event management (create, update, delete)
  - Committee member management
  - Activity feed and monitoring
  - Data export capabilities (PDF, charts)

- **Technical Features:**
  - Responsive design with Fluent UI components
  - Real-time updates via WebSocket
  - Protected admin routes
  - JWT-based authentication
  - RESTful API architecture
  - Error boundary handling

## 🛠️ Technology Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for build tooling
- **Fluent UI** for component library
- **React Router** for navigation
- **Axios** for API communication
- **Chart.js** for data visualization
- **jsPDF** for PDF generation

### Backend
- **Node.js** with Express.js
- **MongoDB** with Mongoose ODM
- **JWT** for authentication
- **bcryptjs** for password hashing
- **CORS** for cross-origin requests

## 📁 Project Structure

```
CommunityWebsite/
├── public/                     # Static assets
│   ├── images/                # Image assets
│   │   └── gallery/          # Gallery images
│   └── vite.svg              # Vite logo
├── server/                    # Backend application
│   ├── config/               # Database configuration
│   ├── middleware/           # Custom middleware
│   ├── models/               # MongoDB models
│   ├── routes/               # API routes
│   ├── scripts/              # Utility scripts
│   ├── docs/                 # API documentation
│   ├── .env                  # Server environment variables
│   ├── package.json          # Server dependencies
│   └── server.js             # Server entry point
├── src/                      # Frontend source code
│   ├── components/           # React components
│   │   ├── admin/           # Admin-specific components
│   │   ├── auth/            # Authentication components
│   │   ├── common/          # Shared components
│   │   ├── events/          # Event-related components
│   │   ├── layout/          # Layout components
│   │   └── theme/           # Theme components
│   ├── contexts/            # React contexts
│   ├── data/                # Static data
│   ├── hooks/               # Custom React hooks
│   ├── pages/               # Page components
│   │   └── admin/           # Admin pages
│   ├── services/            # API and WebSocket services
│   ├── theme/               # Theme configuration
│   ├── types/               # TypeScript type definitions
│   ├── utils/               # Utility functions
│   └── App.tsx              # Main App component
├── .env                     # Frontend environment variables
├── package.json             # Frontend dependencies
├── tsconfig.json            # TypeScript configuration
└── vite.config.ts           # Vite configuration
```

## ⚙️ Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- MongoDB Atlas account (or local MongoDB installation)

### 1. Clone the Repository
```bash
git clone https://github.com/piklu-sutradhar/SSCA.git
cd CommunityWebsite
```

### 2. Install Frontend Dependencies
```bash
npm install
```

### 3. Install Backend Dependencies
```bash
cd server
npm install
cd ..
```

### 4. Environment Configuration

#### Frontend Environment (.env)
```env
VITE_API_URL=http://localhost:5000/api
```

#### Backend Environment (server/.env)
```env
NODE_ENV=development
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key_here
```

**Note:** Replace the MongoDB URI and JWT secret with your own values.

## 🚀 Running the Application

### Development Mode

#### 1. Start the Backend Server
```bash
cd server
npm start
```
The server will start on http://localhost:5000

#### 2. Start the Frontend Development Server
```bash
# In the root directory
npm run dev
```
The frontend will start on http://localhost:5173

### Production Build

#### Build the Frontend
```bash
npm run build
```

#### Preview Production Build
```bash
npm run preview
```

## 🔧 Available Scripts

### Frontend Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run lint` - Run ESLint
- `npm run preview` - Preview production build

### Backend Scripts
- `npm start` - Start the server
- `npm test` - Run tests (not configured yet)

## 🗄️ Database Setup

The application uses MongoDB with the following collections:
- **users** - Admin user accounts
- **events** - Community events
- **committeemembers** - Committee member information
- **registrations** - Event registrations

### Initial Data Setup
To populate the database with initial committee members:
```bash
cd server
node scripts/insertCommitteeMembers.js
```

## 🔐 Authentication & Authorization

- Admin routes are protected using JWT authentication
- Passwords are hashed using bcryptjs
- Protected routes require valid JWT tokens
- Admin access is required for dashboard and management features

## 📱 Pages & Routes

### Public Routes
- `/` - Home page
- `/about` - About page
- `/contact` - Contact page
- `/events` - Events listing
- `/gallery` - Photo gallery
- `/admin/login` - Admin login

### Protected Admin Routes
- `/admin` - Admin dashboard
- `/admin/events` - Event management

## 🎨 UI/UX Features

- Responsive design for all device sizes
- Fluent UI design system
- Custom theme configuration
- Loading states and error handling
- Interactive charts and data visualization
- Export functionality for reports

## 🔧 Development Guidelines

### Code Style
- ESLint configuration for consistent code style
- TypeScript for type safety
- Component-based architecture
- Custom hooks for reusable logic

### Project Conventions
- Components use PascalCase naming
- Files use camelCase naming
- API routes follow RESTful conventions
- Environment variables use SCREAMING_SNAKE_CASE

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the ISC License.

## 📞 Support

For support and questions:
- Create an issue in the GitHub repository
- Contact the development team

## 🔮 Future Enhancements

- Member directory
- Newsletter subscription
- Social media integration
- Mobile app development
- Advanced analytics
- Multi-language support
- Payment integration for events

---

**Built with ❤️ for the community**

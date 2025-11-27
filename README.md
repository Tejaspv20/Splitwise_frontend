# SplitWise - Expense Splitting Frontend

A React + Vite frontend application for splitting expenses with groups. Built with plain CSS and Axios for API calls.

## Features

- **User Authentication**: Register and login with JWT tokens
- **Group Management**: Create and view expense groups
- **Expense Tracking**: Add and view expenses within groups
- **Protected Routes**: All main pages require authentication
- **Responsive Design**: Works on desktop and mobile devices

## Tech Stack

- React 18
- Vite
- React Router v6
- Axios (HTTP client)
- Plain CSS (no frameworks)

## Prerequisites

- Node.js 18+ and npm
- Backend server running at `http://localhost:8081`

## Installation

```bash
# Clone the repository (if not already done)
# git clone <your-repo-url>

# Install dependencies
npm install

# Start the development server
npm run dev
```

The app will be available at `http://localhost:8080`

## Project Structure

```
src/
├── api/
│   └── axiosClient.js       # Axios instance with interceptors
├── context/
│   └── AuthContext.jsx      # Authentication context provider
├── pages/
│   ├── Login.jsx            # Login page
│   ├── Register.jsx         # Registration page
│   ├── Dashboard.jsx        # Main dashboard
│   ├── Groups.jsx           # List all groups
│   ├── CreateGroup.jsx      # Create new group
│   ├── GroupDetails.jsx     # View group and expenses
│   └── AddExpense.jsx       # Add new expense
├── router/
│   ├── AppRouter.jsx        # Main router configuration
│   └── ProtectedRoute.jsx   # Auth-protected route wrapper
├── components/
│   ├── Navbar.jsx           # Navigation bar
│   ├── GroupCard.jsx        # Group display card
│   └── ExpenseCard.jsx      # Expense display card
├── styles/
│   ├── global.css           # Global styles and variables
│   ├── Navbar.css           # Navbar styles
│   ├── Login.css            # Login page styles
│   ├── Register.css         # Register page styles
│   ├── Dashboard.css        # Dashboard styles
│   ├── Groups.css           # Groups page styles
│   ├── CreateGroup.css      # Create group styles
│   ├── GroupDetails.css     # Group details styles
│   ├── AddExpense.css       # Add expense styles
│   ├── GroupCard.css        # Group card styles
│   └── ExpenseCard.css      # Expense card styles
├── App.jsx                  # Main App component
└── main.jsx                 # Application entry point
```

## Backend API Endpoints

The app expects the following backend endpoints at `http://localhost:8081`:

### Authentication
- `POST /auth/register` - Register new user
- `POST /auth/login` - Login and receive JWT token

### Groups
- `GET /groups` - Get all user groups
- `GET /groups/:id` - Get group details
- `POST /groups/create` - Create new group

### Expenses
- `GET /expenses/group/:groupId` - Get expenses for a group
- `POST /expenses/add` - Add new expense

## Authentication

- JWT tokens are stored in `localStorage` under the key `token`
- User data is stored under the key `user`
- All protected API calls include `Authorization: Bearer <token>` header
- 401 responses automatically redirect to login

## Development

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Demo Mode

If the backend is not connected, the app will display demo data to showcase the UI. Connect to the Spring Boot backend to use real data.

## License

MIT

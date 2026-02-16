# Smart Factory Platform - PCB Inspection & Production Management

A comprehensive industrial smart factory platform dedicated to PCB inspection, embedded systems maintenance, and production line supervision.

## Features

### Authentication System
- Professional login page with industrial design
- Password recovery flow
- Password reset functionality
- Role-based authentication (Super Admin & Responsable)

### Super Admin Dashboard
- Global system overview
- Responsable account management (create, edit, delete)
- Roles and permissions management
- Platform-wide notifications and reclamations
- Activity logs monitoring
- System health and performance metrics

### Responsable Dashboard
- Real-time production line monitoring
- PCB inspection tracking (OK/NOT OK pieces)
- Machine performance and uptime monitoring
- Team management (Engineers & Technicians)
- Production estimation with AI forecasting
- AI-powered defect prediction
- Notifications center
- Reclamation creation and tracking

### Key Pages

#### For Super Admin:
- **Dashboard**: System overview, responsable management, activity logs
- **Responsable Management**: Create and manage production managers
- **Notifications**: Platform-wide alerts and messages
- **Reclamations**: Review and respond to issues
- **Activity Logs**: Track system-wide activities
- **Settings**: System configuration

#### For Responsable:
- **Dashboard**: Production overview with real-time metrics
- **Production Lines**: Monitor all production lines status and efficiency
- **PCB Inspection**: Quality control monitoring with defect analysis
- **Machine Performance**: Track machine health, uptime, and maintenance
- **AI Prediction**: ML-powered defect prediction and production forecasting
- **Team Management**: Manage engineers and technicians
- **Notifications**: Personal and team alerts
- **Reclamations**: Submit and track issues

## Demo Credentials

### Super Admin Access
- **Email**: admin@factory.com
- **Password**: any (demo mode)

### Responsable Access
- **Email**: manager@factory.com
- **Password**: any (demo mode)

## Design Features

- **Modern Industrial UI**: Clean, professional design inspired by smart factories
- **Dark/Light Mode**: Full theme support with seamless switching
- **Responsive Layout**: Optimized for desktop and tablet
- **Color-Coded Status**: 
  - Green: OK/Active/Running
  - Red: NOT OK/Error/Critical
  - Yellow: Warning/Maintenance
  - Blue: Info/In Progress
- **Real-time Monitoring**: Live data visualization with charts and graphs
- **Data Visualization**: Interactive charts using Recharts library

## Technology Stack

### Web Application

- **Framework**: React 18.3 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS v4 + custom CSS theme tokens
- **UI Library**: Radix UI (component primitives)
- **Icons**: Lucide React
- **Charts**: Recharts (data visualization)
- **State Management**: React Context API (Auth, Theme)

### Mobile Application (React Native / Expo)

- **Framework**: React Native (Expo-managed)
- **Entry**: `mobile/App.js`
- **Navigation**: React Navigation
  - `@react-navigation/native`
  - `@react-navigation/native-stack`
  - `@react-navigation/bottom-tabs`
- **State Management**: React Context API
  - `mobile/src/contexts/AuthContext.js`
  - `mobile/src/contexts/ThemeContext.js`
- **Platform**: iOS, Android, and Expo Web (for quick previews)

## Project Structure

### Web App (Vite + React)

```
src/
├── app/
│   ├── components/
│   │   ├── shared/          # Shared components (Sidebar, Topbar)
│   │   └── ui/              # UI component library
│   ├── contexts/            # React contexts (Auth, Theme)
│   ├── pages/
│   │   ├── auth/            # Authentication pages
│   │   ├── admin/           # Super Admin pages
│   │   ├── responsable/     # Responsable pages
│   │   └── shared/          # Shared pages (Notifications, etc.)
│   └── App.tsx              # Main app component
└── styles/                  # Global styles and theme
```

### Mobile App (React Native / Expo)

The mobile app lives alongside the web project in the `mobile/` folder:

```
mobile/
├── App.js                        # Mobile app entry (wraps providers + navigation)
├── app.json
├── assets/                       # App icons, splash, etc.
├── index.js
├── package.json
└── src/
    ├── contexts/
    │   ├── AuthContext.js        # Same roles/auth model as the web app
    │   └── ThemeContext.js       # Light/Dark palette approximating the web theme
    ├── navigation/
    │   └── AppNavigator.js       # Root navigator (auth + role-based tabs)
    └── screens/
        ├── auth/                 # Login, Forgot Password, Reset Password
        ├── admin/                # Super Admin dashboard
        ├── responsable/          # Responsable dashboards and KPI pages
        └── shared/               # Notifications, Reclamations, User Management
```

Both apps share the same **concepts, roles, and flows**:

- Roles: `Super Admin` and `Responsable`
- Authentication: same demo credentials and mock login behavior
- Core pages: Dashboards, Production Lines, PCB Inspection, Machine Performance, AI Prediction, User Management, Notifications, Reclamations

## Key Components

### Authentication Flow
- Login with demo credentials
- Forgot password with email verification
- Reset password with validation

### Role-Based Access
- Super Admin: Full system control and responsable management
- Responsable: Production management and team supervision

### Data Visualization
- Production trend charts
- Defect rate analysis
- AI prediction graphs
- Machine performance metrics
- Real-time status indicators

## Usage

1. Open the application
2. Login with demo credentials (see above)
3. Navigate using the sidebar
4. Toggle theme with the sun/moon icon in top bar
5. Explore different pages and features

## Notes

- This is a demo application with mock data
- All data is simulated for demonstration purposes
- No backend integration (frontend only)
- Engineers and Technicians don't have separate dashboards
- They are managed through the Responsable interface

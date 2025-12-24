# Campus Tour Web Application

A comprehensive React-based web application that provides university students and visitors with interactive campus navigation, student services integration, and community features.

## Features

- **Interactive Campus Map**: Navigate campus with real-time location tracking
- **Guided Tours**: Follow predefined tour routes with turn-by-turn navigation
- **Student Services**: Access university services and submit requests
- **Real-time Chat**: Connect with other students and form study groups
- **Application Management**: Apply for scholarships, housing, and programs
- **Offline Support**: Basic functionality works without internet connection

## Technology Stack

- **Frontend**: React 18 with TypeScript
- **Build Tool**: Vite
- **State Management**: Redux Toolkit
- **Routing**: React Router
- **Authentication**: Microsoft Entra ID (Azure AD)
- **Backend**: Supabase
- **Maps**: Google Maps API (to be integrated)

## Project Structure

```
src/
├── components/     # Reusable React components
├── pages/         # Page components
├── services/      # API services and external integrations
├── hooks/         # Custom React hooks
├── store/         # Redux store and slices
├── types/         # TypeScript type definitions
└── assets/        # Static assets
```

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- Supabase account and project
- Microsoft Entra ID application registration
- Google Maps API key (for map functionality)

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Copy environment variables:
   ```bash
   cp .env.example .env
   ```

4. Configure environment variables in `.env`:
   - `VITE_SUPABASE_URL`: Your Supabase project URL
   - `VITE_SUPABASE_ANON_KEY`: Your Supabase anonymous key
   - `VITE_AZURE_CLIENT_ID`: Microsoft Entra ID client ID
   - `VITE_AZURE_TENANT_ID`: Microsoft Entra ID tenant ID
   - `VITE_GOOGLE_MAPS_API_KEY`: Google Maps API key

### Development

Start the development server:
```bash
npm run dev
```

Build for production:
```bash
npm run build
```

## Architecture

The application follows a modular architecture with:

- **Component-based UI**: Reusable React components with TypeScript
- **Centralized State**: Redux Toolkit for global state management
- **Service Layer**: Abstracted API calls and business logic
- **Type Safety**: Comprehensive TypeScript definitions
- **Responsive Design**: Mobile-first approach with cross-browser support

## Authentication

The application uses Microsoft Entra ID for enterprise authentication, providing:
- Single Sign-On (SSO) with university credentials
- Secure token management
- Role-based access control

## Backend Integration

Supabase provides:
- PostgreSQL database with Row Level Security
- Real-time subscriptions for chat and notifications
- File storage for attachments
- Authentication integration

## Contributing

This project follows the campus tour specification. See the implementation tasks in `.kiro/specs/campus-tour/tasks.md` for development roadmap.

## License

This project is part of a university campus tour system implementation.
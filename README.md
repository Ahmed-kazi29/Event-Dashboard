# Event Management Dashboard

A modern, full-stack event management application built with Next.js 15, featuring real-time event creation, management, and filtering capabilities. This application provides a comprehensive solution for managing events with authentication, advanced filtering, sorting, and a responsive user interface.

## Table of Contents

- [Repository Setup](#repository-setup)
- [Environment Configuration](#environment-configuration)
- [Package.json Scripts](#packagejson-scripts)
- [Architecture & Project Structure](#architecture--project-structure)
- [Authentication Flow](#authentication-flow)
- [State Management & Context](#state-management--context)
- [Hooks & Utilities Overview](#hooks--utilities-overview)
- [Key Features](#key-features)
- [Technology Stack](#technology-stack)
- [Learning Resources](#learning-resources)

## Repository Setup

### Prerequisites

- **Node.js Version**: 22.x or higher
- **Package Manager**: npm, yarn, pnpm, or bun

### Installation

```bash
# Clone the repository
git clone https://github.com/Ahmed-kazi29/Event-Dashboard.git
cd event-management

# Install dependencies
npm install
# or
yarn install
# or
pnpm install

# Start the development server
npm run dev
```

### API Setup

The application includes built-in API routes for authentication. The API base URL is configured through environment variables and defaults to `http://localhost:3000/api` for local development.

## Environment Configuration

Create a `.env.local` file in the root directory with the following variables:

```env
# Authentication Credentials
ADMIN_EMAIL=your-secure-email
ADMIN_PASSWORD=your-secure-password

# JWT Configuration
JWT_SECRET=your-jwt-secret-key-minimum-32-characters

# API Configuration
NEXT_PUBLIC_API_URL=http://localhost:3000/api
```

### Environment Variables Explanation

- **ADMIN_EMAIL**: The admin user's email for authentication
- **ADMIN_PASSWORD**: The admin user's password (minimum 6 characters)
- **JWT_SECRET**: Secret key for JWT token generation and verification
- **NEXT_PUBLIC_API_URL**: Public API base URL (accessible in client-side code)

> **Note**: Contact the respective developer for the actual environment values for different deployment environments.

## Package.json Scripts

```json
{
  "scripts": {
    "dev": "next dev --turbopack",
    "build": "next build",
    "start": "next start",
    "lint": "next lint"
  }
}
```

### Scripts Explanation

- **`npm run dev`**: Starts the development server with Turbopack for faster compilation and hot reloading
- **`npm run build`**: Creates an optimized production build of the application
- **`npm run start`**: Starts the production server (requires `npm run build` first)
- **`npm run lint`**: Runs ESLint to check code quality and enforce coding standards

## Architecture & Project Structure

The application follows a modern Next.js 15 App Router architecture with a well-organized file structure:

```
src/
├── app/                          # Next.js App Router
│   ├── api/auth/login/          # API route for authentication
│   ├── auth/login/              # Login page
│   ├── globals.css              # Global styles
│   ├── layout.tsx               # Root layout with providers
│   └── page.tsx                 # Home page (EventDashboard)
│
├── components/                   # React components
│   ├── events/                  # Event-related components
│   │   ├── EventCard.tsx        # Individual event display
│   │   ├── EventDashboard.tsx   # Main dashboard component
│   │   ├── EventHeader.tsx      # Dashboard header
│   │   ├── EventList.tsx        # Event list container
│   │   ├── EmptyState.tsx       # Empty state UI
│   │   └── SearchBar.tsx        # Search functionality
│   ├── providers/               # Context providers
│   │   ├── EventProvider.tsx    # Event state management
│   │   └── QueryProvider.tsx    # React Query setup
│   ├── ui/                      # Reusable UI components
│   │   ├── Button.tsx           # Button component
│   │   ├── Input.tsx            # Input field component
│   │   ├── Modal.tsx            # Modal dialog
│   │   ├── LoadingSpinner.tsx   # Loading indicators
│   │   ├── SkeletonLoader.tsx   # Skeleton loading states
│   │   └── ToastNotification.tsx # Toast notifications
│   ├── EventForm.tsx            # Event creation/editing form
│   ├── FilterControls.tsx       # Event filtering controls
│   └── SortControls.tsx         # Event sorting controls
│
├── hooks/                       # Custom React hooks
│   ├── useApi.ts               # API mutation hook
│   ├── useDebounce.ts          # Debounce functionality
│   ├── useEventActions.ts      # Event CRUD operations
│   ├── useEventFilters.ts      # Filter logic
│   ├── useEvents.ts            # Event context access
│   ├── useLogin.ts             # Authentication hook
│   └── index.ts                # Hook exports
│
├── lib/                        # Utility libraries
│   ├── axios.ts                # HTTP client configuration
│   └── jwt.ts                  # JWT token utilities
│
├── types/                      # TypeScript type definitions
│   ├── auth.types.ts           # Authentication types
│   └── event.types.ts          # Event-related types
│
├── utils/                      # Utility functions
│   ├── date.ts                 # Date formatting utilities
│   └── urlManager.ts           # URL state management
│
├── constants/                  # Application constants
│   └── events.ts               # Event-related constants
│
└── middleware.ts               # Next.js middleware for auth
```

### Architecture Principles

1. **Component-Based Architecture**: Modular, reusable components with single responsibilities
2. **Context-Driven State Management**: Centralized state management using React Context
3. **Custom Hooks Pattern**: Business logic abstracted into reusable hooks
4. **Type Safety**: Comprehensive TypeScript implementation
5. **Separation of Concerns**: Clear separation between UI, business logic, and data layers

## Authentication Flow

The application implements a secure JWT-based authentication system:

### 1. Authentication Process

```mermaid
sequenceDiagram
    participant Client
    participant LoginPage
    participant API
    participant Middleware
    participant Dashboard

    Client->>LoginPage: Access login page
    LoginPage->>API: POST /api/auth/login
    API->>API: Validate credentials
    API->>API: Generate JWT token
    API->>Client: Set HTTP-only cookie
    Client->>Dashboard: Redirect to dashboard
    Dashboard->>Middleware: Check authentication
    Middleware->>Middleware: Verify JWT token
    Middleware->>Dashboard: Allow access
```

### 2. Key Components

- **Login API Route** (`/api/auth/login`): Validates credentials and generates JWT tokens
- **Middleware** (`middleware.ts`): Protects routes and validates authentication
- **JWT Library** (`lib/jwt.ts`): Handles token generation and verification
- **Login Hook** (`useLogin.ts`): Manages login state and API calls

### 3. Security Features

- **HTTP-Only Cookies**: Secure token storage preventing XSS attacks
- **JWT Tokens**: Stateless authentication with configurable expiration
- **Route Protection**: Middleware-based route protection
- **Automatic Redirects**: Seamless navigation based on authentication state

### 4. Protected Routes

All routes except `/auth/login` and `/api/auth/login` require authentication. Unauthenticated users are automatically redirected to the login page.

## State Management & Context

The application uses React Context API for comprehensive state management:

### Event Provider (`EventProvider.tsx`)

The central state management solution that handles:

#### State Structure

```typescript
interface EventContextType {
  events: Event[]; // All events
  filteredAndSortedEvents: Event[]; // Processed events
  searchQuery: string; // Current search term
  sortBy: SortField; // Sort field (date/title)
  sortDirection: SortDirection; // Sort direction (asc/desc)
  filters: FilterOptions; // Active filters
  availableCategories: string[]; // Dynamic categories
  loading: boolean; // Loading state
}
```

#### Key Features

1. **Local Storage Persistence**: Events persist across browser sessions
2. **URL State Synchronization**: Search, filters, and sorting reflect in URL
3. **Debounced Search**: Optimized search with 300ms debounce
4. **Time Overlap Detection**: Prevents scheduling conflicts
5. **Real-time Filtering**: Instant search and filter application

#### State Flow

```mermaid
flowchart TD
    A[User Action] --> B[Context Handler]
    B --> C[Update State]
    C --> D[Sync to localStorage]
    C --> E[Update URL]
    C --> F[Re-compute Filtered Events]
    F --> G[Update UI]
```

### Provider Hierarchy

```jsx
<QueryProvider>
  {" "}
  // React Query for server state
  <EventProvider>
    {" "}
    // Event state management
    <App />
  </EventProvider>
</QueryProvider>
```

## Hooks & Utilities Overview

### Custom Hooks

#### Event Management Hooks

- **`useEvents`**: Access to event context and state
- **`useEventActions`**: CRUD operations with error handling
- **`useEventFilters`**: Filter logic and active filter detection

#### Utility Hooks

- **`useApi`**: Generic API mutation hook with React Query integration
- **`useDebounce`**: Performance optimization for search inputs
- **`useLogin`**: Authentication flow management

### Utility Functions

#### Date Utilities (`utils/date.ts`)

- Date formatting for display and input fields
- Time overlap detection for event scheduling

#### URL Manager (`utils/urlManager.ts`)

- Browser history management
- Query parameter synchronization
- State persistence in URL

#### Constants (`constants/events.ts`)

- Event categories and default filter values
- Local storage keys
- Application-wide constants

## Key Features

### Event Management

- ✅ Create, edit, and delete events
- ✅ Online and in-person event support
- ✅ Time overlap detection
- ✅ Rich event details (title, description, location, links)

### Search & Filtering

- ✅ Real-time event search
- ✅ Advanced filtering by type, category, and date range
- ✅ Dynamic category management
- ✅ Filter state persistence

### User Experience

- ✅ Responsive design with Tailwind CSS
- ✅ Loading states and skeleton screens
- ✅ Toast notifications for user feedback
- ✅ URL-based state management
- ✅ Debounced search for performance

### Security & Authentication

- ✅ JWT-based authentication
- ✅ HTTP-only cookie storage
- ✅ Route protection middleware
- ✅ Secure admin authentication

## Technology Stack

### Frontend

- **[Next.js 15](https://nextjs.org/)**: React framework with App Router
- **[React 19](https://react.dev/)**: UI library with latest features
- **[TypeScript](https://www.typescriptlang.org/)**: Type-safe development
- **[Tailwind CSS 4](https://tailwindcss.com/)**: Utility-first CSS framework

### State Management & Data Fetching

- **[React Query (TanStack Query)](https://tanstack.com/query/latest)**: Server state management
- **[React Context](https://react.dev/reference/react/createContext)**: Client state management
- **[Axios](https://axios-http.com/)**: HTTP client

### Form Management & Validation

- **[Formik](https://formik.org/)**: Form state management
- **[Yup](https://github.com/jquense/yup)**: Schema validation

### Authentication & Security

- **[Jose](https://github.com/panva/jose)**: JWT token handling
- **HTTP-Only Cookies**: Secure token storage

### UI & UX

- **[React Toastify](https://fkhadra.github.io/react-toastify/)**: Toast notifications
- **Custom UI Components**: Reusable component library

## Learning Resources

### Core Technologies

- **[Next.js Documentation](https://nextjs.org/docs)** - Complete Next.js guide
- **[React Documentation](https://react.dev/)** - Modern React concepts
- **[TypeScript Handbook](https://www.typescriptlang.org/docs/)** - TypeScript fundamentals

### Styling & UI

- **[Tailwind CSS Documentation](https://tailwindcss.com/docs)** - Utility-first CSS
- **[Tailwind UI Components](https://tailwindui.com/components)** - Component examples

### State Management

- **[React Query Documentation](https://tanstack.com/query/latest/docs/framework/react/overview)** - Server state management
- **[React Context Guide](https://react.dev/learn/passing-data-deeply-with-context)** - Context patterns

### Authentication & Security

- **[JWT.io](https://jwt.io/)** - JWT token understanding
- **[OWASP Security Guidelines](https://owasp.org/www-project-top-ten/)** - Web security best practices
- **[Next.js Authentication](https://nextjs.org/docs/app/building-your-application/authentication)** - Auth patterns

### Form Handling

- **[Formik Documentation](https://formik.org/docs/overview)** - Form management
- **[Yup Schema Validation](https://github.com/jquense/yup#yup)** - Validation patterns

### Development Tools

- **[React DevTools](https://chrome.google.com/webstore/detail/react-developer-tools/fmkadmapgofadopljbjfkapdkoienihi)** - Debug React components
- **[TanStack Query DevTools](https://tanstack.com/query/latest/docs/framework/react/devtools)** - Debug queries

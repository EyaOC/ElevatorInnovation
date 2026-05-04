# Nechi Elevateur Website

## Overview

This is a full-stack web application for Nechi Elevateur, an elevator manufacturing company. The application is built with a React frontend and Express backend, featuring a content management system that allows real-time editing of website content, services, projects, and contact information.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript
- **Styling**: Tailwind CSS with shadcn/ui components
- **State Management**: Zustand for admin mode state
- **Data Fetching**: TanStack Query (React Query) for server state management
- **Routing**: Wouter for client-side routing
- **Build Tool**: Vite for development and production builds

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **Database**: PostgreSQL with Drizzle ORM
- **Session Management**: PostgreSQL session store
- **API Design**: RESTful API with JSON responses
- **Environment**: Node.js with ES modules

### Database Design
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Connection**: Neon Database serverless connection
- **Migrations**: Drizzle Kit for schema management
- **Tables**: Users, content sections, services, projects, contact info, and contact messages

## Key Components

### Content Management System
- **Admin Mode**: Toggle-based editing interface using Zustand state management
- **Real-time Editing**: Click-to-edit functionality for content sections
- **Modal System**: Dedicated edit and photo upload modals
- **Content Types**: Hero sections, about content, services, projects, and contact information

### User Interface Components
- **Design System**: shadcn/ui components with Radix UI primitives
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Interactive Elements**: Forms, modals, tooltips, and toast notifications
- **Admin Bar**: Persistent editing toolbar when in admin mode

### API Endpoints
- **Content Sections**: CRUD operations for editable content
- **Services**: Management of company services with features
- **Projects**: Portfolio management with status tracking
- **Contact**: Contact information and message handling
- **Users**: User authentication and management

## Data Flow

1. **Client Requests**: React components use TanStack Query to fetch data
2. **API Layer**: Express routes handle HTTP requests with validation
3. **Database Operations**: Drizzle ORM manages PostgreSQL interactions
4. **Response Processing**: JSON responses with error handling
5. **UI Updates**: React Query invalidates cache and triggers re-renders

### Admin Workflow
1. User toggles admin mode in the application
2. Content becomes editable with click-to-edit functionality
3. Changes are sent to API endpoints for validation and storage
4. Database updates are reflected in real-time via query invalidation

## External Dependencies

### Frontend Dependencies
- **UI Framework**: React 18+ with TypeScript
- **Styling**: Tailwind CSS with PostCSS
- **Icons**: Lucide React icons
- **Forms**: React Hook Form with Zod validation
- **Date Handling**: date-fns for date formatting
- **Carousel**: Embla Carousel for image galleries

### Backend Dependencies
- **Database**: @neondatabase/serverless for PostgreSQL connection
- **Validation**: Zod for schema validation
- **Session Store**: connect-pg-simple for PostgreSQL sessions
- **Development**: tsx for TypeScript execution

### Development Tools
- **Build System**: Vite with TypeScript support
- **Database Management**: Drizzle Kit for migrations
- **Development Server**: Express with Vite middleware
- **Error Handling**: Runtime error overlay for development

## Deployment Strategy

### Build Process
1. **Frontend Build**: Vite compiles React application to static assets
2. **Backend Build**: esbuild bundles server code for production
3. **Database Setup**: Drizzle migrations ensure schema consistency
4. **Asset Optimization**: Static assets are optimized and served

### Production Configuration
- **Environment Variables**: DATABASE_URL for PostgreSQL connection
- **Static Serving**: Express serves built React application
- **API Routes**: RESTful endpoints for content management
- **Error Handling**: Production-ready error responses

### Development Environment
- **Hot Module Replacement**: Vite HMR for fast development
- **TypeScript Checking**: Real-time type checking
- **Database Seeding**: Initial content population
- **Logging**: Request logging for API endpoints

The application is designed to be easily deployable on platforms like Replit, with automatic database provisioning and environment variable management.
# Consórcio Premium - Landing Page

## Overview

This is a modern landing page for a consortium business (ConsórcioMax) built with React, TypeScript, and a Node.js backend. The application features a responsive design using shadcn/ui components and Tailwind CSS, with a backend infrastructure ready for database integration using Drizzle ORM and PostgreSQL.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter for lightweight client-side routing
- **Styling**: Tailwind CSS with custom CSS variables for theming
- **UI Components**: shadcn/ui component library with Radix UI primitives
- **State Management**: React Query (TanStack Query) for server state management
- **Forms**: React Hook Form with Zod validation
- **Build Tool**: Vite for fast development and building

### Backend Architecture
- **Runtime**: Node.js with Express.js
- **Language**: TypeScript with ES modules
- **Database**: PostgreSQL with Drizzle ORM (configured but not yet implemented)
- **Session Storage**: PostgreSQL sessions using connect-pg-simple
- **Database Provider**: Neon Database (serverless PostgreSQL)

### Design System
- **Theme**: Dark theme with orange accent color (#f7941e)
- **Typography**: Poppins font family
- **Component System**: Consistent design tokens using CSS custom properties
- **Responsive Design**: Mobile-first approach with responsive breakpoints

## Key Components

### Frontend Components
1. **Header**: Navigation with smooth scrolling and mobile menu
2. **Hero Section**: Main landing area with lead capture form
3. **Benefits Section**: Feature showcase with icons and descriptions
4. **How It Works Section**: Step-by-step process explanation
5. **Footer**: Contact information and social links
6. **WhatsApp Button**: Floating action button for instant contact
7. **Lead Form**: Contact form with validation and phone formatting

### Backend Components
1. **Express Server**: Main application server with middleware setup
2. **Route Registration**: Modular route handling system
3. **Storage Interface**: Abstracted storage layer with memory implementation
4. **Database Schema**: User model with Drizzle ORM integration

### UI Component Library
Comprehensive shadcn/ui component set including:
- Form controls (Input, Button, Checkbox, Select)
- Layout components (Card, Dialog, Sheet)
- Navigation components (Accordion, Tabs, Dropdown)
- Feedback components (Toast, Alert, Progress)

## Data Flow

1. **Client Requests**: Frontend makes API calls using React Query
2. **Form Submissions**: Lead form data validated with Zod schemas
3. **Server Processing**: Express routes handle API endpoints
4. **Database Operations**: Drizzle ORM manages PostgreSQL interactions
5. **State Management**: React Query caches and synchronizes server state

## External Dependencies

### Database & Infrastructure
- **Neon Database**: Serverless PostgreSQL hosting
- **Drizzle Kit**: Database migrations and schema management

### Frontend Libraries
- **Radix UI**: Accessible component primitives
- **Lucide React**: Icon library
- **Date-fns**: Date manipulation utilities
- **React Hook Form**: Form management
- **Wouter**: Lightweight routing

### Development Tools
- **Vite**: Build tool and development server
- **TypeScript**: Type safety and developer experience
- **ESBuild**: Production bundling
- **PostCSS**: CSS processing with Tailwind

## Deployment Strategy

### Development
- **Local Development**: Vite dev server with HMR
- **Type Checking**: TypeScript compilation without emit
- **Database**: Local PostgreSQL or Neon development database

### Production Build
- **Frontend**: Vite builds to `dist/public` directory
- **Backend**: ESBuild bundles server to `dist/index.js`
- **Assets**: Static files served from build directory
- **Environment**: Production Node.js server

### Database Management
- **Migrations**: Drizzle Kit manages schema changes
- **Connection**: Environment variable-based database URL
- **Security**: Proper connection pooling and error handling

### Replit Integration
- **Development Banner**: Automatic Replit branding for external access
- **Error Overlay**: Runtime error modal for development
- **Cartographer**: Replit-specific development tooling

The application is designed as a high-converting landing page for a consortium business, with a focus on lead generation through an optimized user experience and professional design.
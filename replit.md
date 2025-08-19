# Overview

This is an e-commerce platform built for Electroboti.CS, an educational electronics components company. The application serves as a comprehensive catalog and shopping system for electronic kits, individual components, and educational materials targeting students learning robotics and programming. The platform features product browsing, shopping cart functionality, user authentication via Replit Auth, and order management.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **React SPA**: Single-page application using React with TypeScript
- **Routing**: Wouter for client-side routing with conditional rendering based on authentication state
- **UI Framework**: Shadcn/ui components with Tailwind CSS for styling
- **State Management**: React Context for cart management, TanStack Query for server state
- **Build Tool**: Vite for development and production builds

## Backend Architecture
- **Express.js Server**: RESTful API server with TypeScript support
- **Authentication**: Replit OIDC integration with session-based auth using express-session
- **Database Layer**: Drizzle ORM for type-safe database operations
- **API Design**: RESTful endpoints for products, kits, categories, cart, and orders
- **File Structure**: Modular separation with shared schemas between client and server

## Data Storage Solutions
- **Database**: PostgreSQL via Neon Database with connection pooling
- **ORM**: Drizzle ORM with schema-first approach and automatic type generation
- **Session Storage**: PostgreSQL-backed session storage for authentication
- **Schema Management**: Unified schema definitions in shared directory for type safety

## Authentication and Authorization
- **Identity Provider**: Replit OIDC for user authentication
- **Session Management**: Express-session with PostgreSQL storage
- **Security**: HTTPS-only cookies, CSRF protection, secure session configuration
- **User Flow**: Landing page for unauthenticated users, full app access post-login

## Core Business Logic
- **Product Catalog**: Categories, individual components, and educational kits with different complexity levels
- **Shopping Cart**: Session-based cart management with real-time updates
- **Order Processing**: Complete order workflow from cart to order confirmation
- **Educational Focus**: Three-tier kit system (Jr/Medio/Master) targeting different skill levels

# External Dependencies

## Third-Party Services
- **Neon Database**: Serverless PostgreSQL hosting with connection pooling
- **Replit OIDC**: Authentication service integration
- **Unsplash**: Default product images via CDN

## Frontend Libraries
- **UI Components**: Radix UI primitives with Shadcn/ui styling system
- **Data Fetching**: TanStack React Query for server state management
- **Form Handling**: React Hook Form with Zod validation
- **Styling**: Tailwind CSS with custom design tokens and CSS variables

## Backend Dependencies
- **Database**: @neondatabase/serverless for PostgreSQL connectivity
- **Authentication**: openid-client and passport for OIDC integration
- **Session Storage**: connect-pg-simple for PostgreSQL session store
- **Development**: tsx for TypeScript execution, esbuild for production builds

## Development Tools
- **Build System**: Vite with React plugin and TypeScript support
- **Database Migrations**: Drizzle Kit for schema management
- **Replit Integration**: Custom plugins for development environment integration
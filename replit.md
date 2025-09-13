# Anointa - Gospel Music Streaming Service

## Overview

Anointa is a web-based gospel music streaming service that provides a curated listening experience for gospel music fans. The platform offers a freemium model where visitors can preview the first 20 seconds of any track without authentication, authenticated users get unlimited streaming, and premium subscribers receive additional download privileges (up to 10 MP3 downloads per month). The application features a modern, responsive design with comprehensive playlist management, user authentication, and administrative tools for content management.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **React with TypeScript**: Component-based UI architecture using functional components and hooks
- **Wouter**: Lightweight client-side routing for navigation between pages
- **Vite**: Modern build tool for fast development and optimized production builds
- **Tailwind CSS**: Utility-first CSS framework with custom theming and responsive design
- **Shadcn/ui Components**: Pre-built, accessible UI component library built on Radix UI primitives
- **TanStack Query**: Server state management for API calls, caching, and data synchronization

### Backend Architecture
- **Express.js**: Node.js web application framework serving as the main API server
- **Drizzle ORM**: Type-safe database ORM for PostgreSQL operations with schema migrations
- **JWT Authentication**: Token-based authentication system with bcrypt password hashing
- **RESTful API Design**: Conventional REST endpoints for all CRUD operations
- **Multer**: File upload middleware for handling audio files and cover art

### Database Design
- **PostgreSQL**: Primary database with enum types for plan types and music genres
- **Normalized Schema**: Separate tables for users, artists, albums, tracks, playlists, and analytics
- **Relationship Management**: Foreign key constraints maintaining data integrity across entities
- **User Activity Tracking**: Dedicated tables for streams, downloads, and favorites

### Authentication & Authorization
- **JWT-based Sessions**: Stateless authentication using JSON Web Tokens
- **Password Security**: Bcrypt hashing for secure password storage
- **Role-based Access**: Admin privileges for content management and analytics
- **Plan-based Features**: Free vs premium tier enforcement throughout the application

### Media Management
- **File Storage**: Direct server-side storage for audio files and cover art
- **Streaming Strategy**: Preview mode (20-second clips) vs full streaming based on authentication
- **Download Controls**: Secure download generation with usage tracking for premium users

### State Management Patterns
- **React Context**: Global state for authentication (user session) and audio player
- **Component State**: Local state management for forms, UI interactions, and temporary data
- **Server State**: TanStack Query for API data caching and synchronization

## External Dependencies

### Payment Processing
- **Stripe**: Complete payment infrastructure including subscription management, billing, and customer portal integration

### Database Infrastructure
- **PostgreSQL**: Production database with connection pooling via node-postgres
- **Neon Database**: Cloud PostgreSQL service (based on environment configuration)

### Development & Build Tools
- **ESBuild**: Fast JavaScript/TypeScript bundler for server-side code
- **PostCSS**: CSS processing with Tailwind CSS and Autoprefixer
- **TypeScript**: Static type checking across frontend, backend, and shared code

### UI & Design System
- **Radix UI**: Headless, accessible component primitives
- **Lucide React**: Icon library for consistent iconography
- **Google Fonts**: Typography using Inter (sans-serif) and Playfair Display (serif)

### Audio Processing
- **HTML5 Audio API**: Native browser audio playback with custom controls
- **File Upload**: Multer for handling MP3 file uploads in admin interface

### Frontend Libraries
- **React Hook Form**: Form validation and management with Zod schema validation
- **Date-fns**: Date manipulation and formatting utilities
- **Class Variance Authority**: Utility for component variant styling
- **CLSX & Tailwind Merge**: Conditional CSS class composition
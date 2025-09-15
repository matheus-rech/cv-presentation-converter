# CV Presentation Converter

## Overview

CV Presentation Converter is a web application that transforms HTML CV presentations into responsive, cross-platform compatible formats. The system allows users to upload HTML CV files, optimize them for different devices (mobile, tablet, desktop), and export them to multiple formats including PDF, PowerPoint, and optimized HTML. The application features a professional design interface inspired by Google Slides and Canva, with comprehensive responsive editing capabilities and real-time preview functionality.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **React with TypeScript**: Modern React application using functional components and hooks for state management
- **Vite Build System**: Fast development server and optimized production builds with hot module replacement
- **UI Components**: Shadcn/ui component library built on Radix UI primitives for consistent, accessible interface elements
- **Styling**: Tailwind CSS with custom design tokens for Google-inspired color palette and typography
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: React Query (TanStack Query) for server state management and local React state for UI interactions

### Backend Architecture
- **Express.js Server**: RESTful API server with middleware for request processing and error handling
- **TypeScript**: Full-stack type safety with shared schema definitions
- **Modular Storage Interface**: Abstracted storage layer supporting both in-memory (development) and database (production) implementations
- **File Processing**: Multer middleware for handling HTML file uploads and processing

### Database Schema
- **Users Table**: Authentication and user management with username/password
- **Presentations Table**: Stores original HTML content, optimized versions, and metadata about responsive breakpoints
- **Slides Table**: Individual slide content with device-specific optimizations (mobile, tablet, desktop variants)
- **Drizzle ORM**: Type-safe database operations with PostgreSQL dialect and Neon database integration

### Responsive Design System
- **Device Breakpoints**: Three-tier responsive system (mobile: 375px, tablet: 768px, desktop: 1200px+)
- **Element Targeting**: CSS selector-based system for identifying and modifying specific presentation elements
- **Property Adjustments**: Granular control over typography, spacing, layout properties per device
- **Real-time Preview**: Live preview system showing changes across all device breakpoints simultaneously

### Design System
- **Google-Inspired Palette**: Primary blue (#4285F4), success green (#34A853), warning red (#EA4335)
- **Typography**: Inter font family with hierarchical scale from 12px to 56px
- **Spacing System**: Tailwind's 4px base unit system with consistent gaps and padding
- **Component Variants**: Comprehensive button, card, and form component variants with hover states

## External Dependencies

### Core Infrastructure
- **Neon Database**: Serverless PostgreSQL database for production data storage
- **Drizzle Kit**: Database migrations and schema management
- **Replit Platform**: Development environment with integrated hosting and deployment

### UI Framework Dependencies
- **Radix UI**: Accessible, unstyled component primitives for complex UI elements (dialogs, dropdowns, tooltips, etc.)
- **React Query**: Server state synchronization and caching for API calls
- **Lucide React**: Consistent icon library for all interface icons
- **Class Variance Authority**: Type-safe component variant styling system

### Development Tools
- **ESBuild**: Fast JavaScript bundler for production builds
- **PostCSS**: CSS processing with Tailwind integration
- **TSX**: TypeScript execution for development server
- **React Hook Form**: Form state management with validation

### File Processing
- **Multer**: Node.js middleware for handling multipart/form-data file uploads
- **HTML/CSS Parsing**: Browser-native APIs for parsing and manipulating uploaded HTML content
- **Export Libraries**: Client-side libraries for generating PDF and PowerPoint files from HTML content

### Authentication & Security
- **Connect-PG-Simple**: PostgreSQL session store for user authentication
- **Express Session**: Session management middleware for maintaining user state
- **Bcrypt**: Password hashing for secure user credential storage

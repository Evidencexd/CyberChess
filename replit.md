# Overview

This is a cyberpunk-themed chess game built as a full-stack web application. The project features a React frontend with a futuristic aesthetic, an Express.js backend, and PostgreSQL database integration. The chess game includes standard gameplay mechanics with move validation, captured piece tracking, move history, promotion handling, and game status detection (checkmate, stalemate, check). The interface uses a dark cyberpunk theme with cyan accents and holographic styling effects.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development
- **Styling**: TailwindCSS with custom cyberpunk theme variables and Radix UI components for consistent, accessible UI elements
- **State Management**: Custom React hooks for chess game logic (`useChessGame`) with local component state management
- **Routing**: Wouter for lightweight client-side routing
- **Data Fetching**: TanStack Query (React Query) for server state management and caching
- **Chess Logic**: Chess.js library for game rules, move validation, and board state management
- **Build Tool**: Vite for fast development and optimized production builds

## Backend Architecture
- **Framework**: Express.js with TypeScript for API development
- **Architecture Pattern**: RESTful API design with route-based organization
- **Storage Interface**: Abstract storage layer (`IStorage`) with in-memory implementation (`MemStorage`) for development
- **Error Handling**: Centralized error handling middleware for consistent API responses
- **Development**: Hot module replacement and middleware integration with Vite in development mode

## Data Storage Solutions
- **Database**: PostgreSQL configured via Drizzle ORM for type-safe database operations
- **ORM**: Drizzle ORM with schema-first approach and automatic migration generation
- **Schema**: User management system with username/password authentication structure
- **Connection**: Neon serverless PostgreSQL adapter for cloud database connectivity
- **Development Storage**: In-memory storage implementation for rapid prototyping and testing

## Authentication and Authorization
- **Session Management**: Express sessions with PostgreSQL session store (`connect-pg-simple`)
- **User Schema**: Basic username/password authentication with unique constraints
- **Validation**: Zod schema validation for user input sanitization and type checking

## External Dependencies
- **Database Provider**: Neon Database (serverless PostgreSQL)
- **UI Components**: Radix UI primitives for accessible, unstyled components
- **Chess Engine**: Chess.js for comprehensive chess game logic and move validation
- **Styling Framework**: TailwindCSS with custom cyberpunk color scheme and animations
- **Development Tools**: 
  - Replit integration with runtime error overlay and development banner
  - ESBuild for production bundling
  - TypeScript for static type checking
- **Date Utilities**: date-fns for date manipulation and formatting
- **Class Utilities**: clsx and class-variance-authority for dynamic CSS class management
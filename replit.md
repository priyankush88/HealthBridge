# HealthBridge Medical Website

## Overview

HealthBridge is a professional medical website serving as a joint platform for two medical specialists in Kolkata, India: Dr. Soham Ghosh (Orthopaedic & Hand Surgery Specialist) and Dr. Dorothy Dessa (Reproductive Medicine Specialist). The website establishes credibility, provides information about their expertise, and facilitates patient connections through consultation location information.

**Tagline**: "Restoring Mobility. Nurturing Life. Expert Care for Every Journey."

**Primary Purpose**: Information platform for patients seeking orthopaedic, hand surgery, or fertility treatment in Kolkata, as well as for referring doctors and medical peers.

## Recent Updates (October 31, 2025)

### Certificate Grid Gallery Component
- Added responsive `CertificateGrid` component with lightbox functionality
- Implemented on both Dr. Soham and Dr. Dorothy pages
- **Dr. Soham (Blue Theme)**: 4 certificates including 2 new additions:
  - Testimonial from Department of Hand Surgery, CMC Vellore (2024)
  - Dr. George Anderson Medal for MCh Hand Surgery (2022)
- **Dr. Dorothy (Orange Theme)**: 2 certificates
- Features:
  - Responsive CSS Grid layout (1/2/3 columns based on screen size)
  - `object-fit: contain` ensures aspect ratios preserved (no cropping/distortion)
  - Click-to-enlarge lightbox with full-screen modal
  - Navigation arrows in lightbox (Previous/Next)
  - Hover effects with zoom icon overlay
  - Keyboard navigation (Arrow keys, Escape)
  - Theme-aware styling (blue/orange borders and overlays)
- Easy expansion: Add image to array (see `CERTIFICATE_GRID_USAGE_GUIDE.md`)

### Footer Update
- Changed branding to "DriviAI. All rights reserved"
- Added animated rotating DriviAI logo (20px, 3-second rotation)

### Online Booking Display
- Updated online booking locations to show "Online Appointment" with red "Click Here" superscript
- Removed phone numbers from online booking locations (Institute of Neuroscience, Apollo, Manipal)
- Clear visual distinction between phone contact and online booking with Globe/Phone icons

### Spacing Optimization
- Reduced page spacing globally for tighter, more compact layout
- Hero section: py-16 md:py-24 → py-8 md:py-12
- Page sections: py-8 → py-4 for consistent header-to-content spacing

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React 18+ with TypeScript, using Vite as the build tool and development server.

**Routing**: Wouter for lightweight client-side routing with the following page structure:
- Home (`/`)
- Dr. Soham Ghosh profile (`/dr-soham`)
- Dr. Dorothy Dessa profile (`/dr-dorothy`)
- Expertise overview (`/expertise`)
- Consulting locations (`/locations`)
- Patient resources (`/resources`)
- Contact form (`/contact`)

**UI Component System**: 
- **shadcn/ui** components with Radix UI primitives
- **Tailwind CSS** for styling with custom healthcare-optimized Material Design theme
- **Inter font family** from Google Fonts for all typography
- Custom color scheme with dual-doctor theming (blue for Dr. Soham, orange for Dr. Dorothy)

**Design System**:
- Healthcare-optimized Material Design approach prioritizing trust, clarity, and accessibility
- Consistent spacing using Tailwind's 4px-based scale
- Responsive breakpoints (mobile-first design)
- Custom CSS variables for theming defined in `client/src/index.css`
- Hover and elevation effects for interactive elements

**State Management**: 
- TanStack Query (React Query) for server state management
- React Hook Form with Zod validation for form handling

**Key UI Patterns**:
- Doctor profile cards with images, specializations, and credentials
- Expertise cards with icons and descriptions
- Location cards with address, timing, and contact information
- Timeline components for educational background
- Certificate grid gallery with lightbox modal
- FAQ accordion items
- Smooth scroll-to-top on navigation

### Backend Architecture

**Framework**: Express.js server with TypeScript running on Node.js.

**Server Structure**:
- Minimal REST API setup (routes prefixed with `/api`)
- Vite development server integration for hot module replacement
- Static file serving for production builds
- In-memory storage implementation (currently using MemStorage class)

**Key Design Decision**: The backend is intentionally minimal as this is primarily a static informational website. The storage interface is designed to support future database integration without requiring significant refactoring.

### Data Storage Solutions

**Current Implementation**: In-memory storage using a Map-based system defined in `server/storage.ts`.

**Schema Definition**: Drizzle ORM schema defined in `shared/schema.ts` with PostgreSQL dialect configuration, prepared for future database integration.

**Data Models**:
- User table (basic authentication structure)
- Contact form validation schema (Zod-based, not yet persisted)

**Design Rationale**: The application is structured to easily migrate from in-memory storage to PostgreSQL via Drizzle ORM. The schema and configuration are already in place, allowing future database provisioning without architectural changes.

### Form Handling and Validation

**Approach**: React Hook Form with Zod schema validation for type-safe form handling.

**Contact Form Schema**: Validates name, email, phone, doctor selection, and message fields with minimum length requirements and format validation.

**Design Rationale**: Zod provides runtime type safety and clear error messages, while React Hook Form offers performant form state management with minimal re-renders.

### SEO and Meta Information

**Implementation**: 
- Semantic HTML structure
- Meta tags for title, description, keywords, and Open Graph protocol
- Descriptive alt text for images
- Proper heading hierarchy

**Target Keywords**: Hand Surgeon Kolkata, Fertility Specialist Kolkata, Orthopaedic Surgeon Kolkata, Reproductive Medicine Kolkata, IVF Kolkata, Hand Microsurgery, MCh Hand Surgery.

### Build and Deployment

**Development**: 
- Vite dev server with HMR
- TypeScript compilation with path aliases
- Replit-specific plugins for development tooling

**Production Build**:
- Vite builds the client to `dist/public`
- esbuild bundles the server to `dist`
- Static assets served from the build directory

**Path Aliases**:
- `@/*` → `client/src/*`
- `@shared/*` → `shared/*`
- `@assets/*` → `attached_assets/*`

## External Dependencies

### UI Component Libraries
- **Radix UI**: Headless, accessible component primitives (accordion, dialog, dropdown, navigation, etc.)
- **shadcn/ui**: Pre-built component library based on Radix UI with Tailwind styling
- **Lucide React**: Icon library for consistent iconography
- **React Icons**: Additional icons (specifically SiWhatsapp for WhatsApp integration)

### Styling and Design
- **Tailwind CSS**: Utility-first CSS framework
- **class-variance-authority**: Variant-based component styling
- **clsx & tailwind-merge**: Class name management utilities
- **Google Fonts (Inter)**: Typography system

### Form Management
- **React Hook Form**: Performant form state management
- **Zod**: TypeScript-first schema validation
- **@hookform/resolvers**: Zod resolver integration for React Hook Form

### Data Fetching
- **TanStack Query (React Query)**: Async state management and data synchronization

### Database (Prepared, Not Active)
- **Drizzle ORM**: TypeScript ORM with type-safe queries
- **drizzle-zod**: Integration between Drizzle and Zod schemas
- **@neondatabase/serverless**: PostgreSQL serverless driver (configured but database not provisioned)
- **drizzle-kit**: Database migration and introspection tool

### Routing and Navigation
- **wouter**: Lightweight client-side routing library

### Development Tools
- **Vite**: Build tool and development server
- **TypeScript**: Type safety and developer experience
- **esbuild**: Fast JavaScript bundler for server code
- **tsx**: TypeScript execution for development

### Replit Integration
- **@replit/vite-plugin-runtime-error-modal**: Error overlay for development
- **@replit/vite-plugin-cartographer**: Development tooling
- **@replit/vite-plugin-dev-banner**: Development environment indicator

### Carousel/Slider (Available)
- **embla-carousel-react**: Touch-friendly carousel component

### Date Handling
- **date-fns**: Modern JavaScript date utility library

### Session Management (Prepared)
- **connect-pg-simple**: PostgreSQL session store for Express (configured but not active)

### Additional Utilities
- **cmdk**: Command menu component library
- **nanoid**: Unique ID generation
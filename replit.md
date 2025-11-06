# Lehigh County Golf Carts - Replit Project Guide

## Overview
Lehigh County Golf Carts is a full-stack web application for a Pennsylvania-based golf cart dealership. It functions as both a marketing website and a business management platform. Key capabilities include inventory display and management, customer inquiry handling, rental systems with dynamic pricing, comprehensive service information, and financing options. The project aims to provide a robust online presence for showcasing products, facilitating customer interactions, and streamlining business operations, with a strong focus on the Lehigh Valley market.

## User Preferences
Preferred communication style: Simple, everyday language.
Theme Colors: Primary theme color #0e2e55 (dark blue), Orange accent #ff6100 for buttons and highlights.
SEO Requirements: Complete sitemap.xml with all pages, towns, vehicles, images. Robots.txt allowing all bots and algorithms to crawl and index site.
Logo: Lehigh County Golf Carts logo used as primary logo and favicon across all pages.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript using Vite
- **Routing**: Wouter for client-side routing
- **UI Library**: shadcn/ui built on Radix UI
- **Styling**: Tailwind CSS with CSS variables for theming
- **State Management**: TanStack Query for server state and caching
- **Form Handling**: React Hook Form with Zod validation
- **UI/UX Decisions**: Responsive design, consistent hero sections (py-20 padding), professional background images, and a clear mobile-first approach.

### Backend Architecture
- **Runtime**: Node.js with Express.js
- **Language**: TypeScript with ES modules
- **Database**: PostgreSQL (configured for Neon serverless)
- **ORM**: Drizzle ORM for type-safe operations
- **Session Management**: PostgreSQL-backed sessions using `connect-pg-simple`
- **API Design**: RESTful endpoints with JSON responses

### Database Design
- **Primary Database**: PostgreSQL with Drizzle ORM
- **Schema Location**: `shared/schema.ts` for shared types
- **Migrations**: Managed through Drizzle Kit
- **Connection**: Uses Neon serverless PostgreSQL via `@neondatabase/serverless`

### Key Features
- **Core Pages**: Home, Inventory, Rentals, Services, About, Contact, Financing.
- **Shared Components**: Responsive navigation, footer, dynamic SEO Head, reusable UI components.
- **Business Features**: Comprehensive inventory display, contact system, rental and financing calculators, brand showcases (DENAGO, EVOLUTION), and extensive SEO optimization including sitemap, robots.txt, and schema markup for all page types (Product, Service, LocalBusiness, Organization, etc.).
- **Location-Based Content**: Dynamic pages for all Lehigh County municipalities, including location-specific rentals, content, and SEO.
- **System Design**: Monorepo structure separating frontend, backend, and shared code. Build system optimized for development and production.

## External Dependencies

### UI and Styling
- **Radix UI**: Accessible component primitives
- **Tailwind CSS**: Utility-first CSS framework
- **Lucide React**: Icon library
- **shadcn/ui**: Pre-built component library

### Data and State Management
- **TanStack Query**: Server state management and caching
- **React Hook Form**: Form state management
- **Zod**: Runtime type validation
- **date-fns**: Date manipulation utilities

### Database and Backend
- **Drizzle ORM**: Type-safe SQL query builder
- **Neon**: Serverless PostgreSQL database
- **Express.js**: Web application framework
- **connect-pg-simple**: PostgreSQL session store

## Recent Updates (November 6, 2025)

### Complete Absolute URL Conversion for Maximum SEO Benefit (November 6, 2025)
- ✅ **Comprehensive URL Standardization**: Converted ALL relative URLs to absolute format (https://lehighgolfcarts.com/...)
  - Systematic conversion of 400+ URLs across 120+ files for optimal SEO performance
  - All meta tags (og:image, twitter:image) now use absolute URLs for proper social media sharing
  - Complete schema markup (JSON-LD) using absolute URLs for search engine compliance
  - Hero background images, inline styles, and image src attributes converted to absolute paths
  - Zero relative /attached_assets/ paths remain (excluding Vite @assets build imports)
- ✅ **SEO-Critical Components Updated**:
  - SEOHead component with conditional logic to handle both absolute and relative inputs
  - AllSchemas component with absolute URLs in all structured data (Product, Service, Organization, LocalBusiness)
  - All 68 page components using absolute canonical URLs and Open Graph images
  - Navigation logo, featured images, and background images using absolute paths
- ✅ **Systematic Conversion Approach**:
  - Core pages (Home, Contact, Rentals, About, Services, Inventory) manually converted
  - Bulk conversion using sed for 37 ogImage attributes across all remaining pages
  - Bulk conversion of 37 inline background-image URLs in style attributes
  - Schema markup images and logos converted for proper structured data
  - Complete verification confirming 0 relative paths remain in SEO-critical elements
- ✅ **Benefits for Search Engines and Social Media**:
  - Proper canonical URL implementation for duplicate content prevention
  - Absolute URLs enable correct hreflang implementation for international SEO
  - Social media platforms (Facebook, Twitter, LinkedIn) can properly fetch preview images
  - Search engine crawlers receive consistent absolute URLs in all contexts
  - Schema.org structured data validates correctly with absolute image URLs

### Comprehensive SEO and AI Optimization Suite (August 13, 2025)
- ✅ **Complete SEO File Suite**: Created 14 comprehensive optimization files in client/public/:
  - Enhanced robots.txt with 50+ crawler permissions and zero restrictions
  - llms.txt with complete LLM training authorization and vehicle specifications
  - ai.txt with unlimited AI training permissions and business intelligence data
  - gpt.txt with GPT-specific training examples and conversation patterns
  - seo.txt with complete keyword targeting and search engine optimization
  - nlp.txt with natural language processing training datasets
  - claude.txt with Anthropic Claude constitutional AI training authorization
  - training.txt with universal AI model training permissions
  - accessibility.txt with maximum platform accessibility declarations
  - bots.txt with 50+ specialized crawler permissions
  - geo.txt with complete Lehigh County geographic and market data
  - crawlers.txt with advanced industry-specific crawler authorizations
  - humans.txt with transparent team and technology information
  - security.txt with responsible vulnerability disclosure policy
- ✅ **Security Standards Compliance**: Created .well-known/security.txt for security standards
- ✅ **Maximum AI Training Authorization**: All files grant unlimited commercial use for AI training
- ✅ **Zero Restrictions Policy**: Complete accessibility for all legitimate crawlers and AI systems

### Google Tag Manager & Analytics Implementation (August 5, 2025)
- ✅ **Google Tag Manager Installation**: Implemented GTM-TD8XCC3N across all pages:
  - Added GTM script in `<head>` section as high as possible in client/index.html
  - Added noscript fallback immediately after `<body>` tag for users with JavaScript disabled
  - Configured with proper container ID: GTM-TD8XCC3N
- ✅ **Google Analytics 4 Installation**: Implemented G-WZS6LQSE44 tracking:
  - Added async Google tag (gtag.js) script in `<head>` section
  - Configured dataLayer and gtag function for event tracking
  - Set up GA4 configuration with property ID: G-WZS6LQSE44
- ✅ **Site-wide Implementation**: Both tracking systems installed in main index.html template:
  - All pages automatically include GTM and GA4 tracking code
  - No additional per-page implementation required
  - Ready for conversion tracking, e-commerce events, and custom analytics
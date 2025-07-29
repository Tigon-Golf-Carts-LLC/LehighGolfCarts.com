# Lehigh County Golf Carts - Replit Project Guide

## Overview

Lehigh County Golf Carts is a full-stack web application for a Pennsylvania-based golf cart dealership. The application serves as both a marketing website and a business management platform, featuring inventory management, customer inquiries, rental systems, and comprehensive service information.

## User Preferences

Preferred communication style: Simple, everyday language.
Theme Colors: Primary theme color #0e2e55 (dark blue), Orange accent #ff6100 for buttons and highlights.
SEO Requirements: Complete sitemap.xml with all pages, towns, vehicles, images. Robots.txt allowing all bots and algorithms to crawl and index site.
Logo: Lehigh County Golf Carts logo used as primary logo and favicon across all pages.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **Routing**: Wouter for client-side routing
- **UI Library**: shadcn/ui components built on Radix UI primitives
- **Styling**: Tailwind CSS with CSS variables for theming
- **State Management**: TanStack Query for server state management and caching
- **Form Handling**: React Hook Form with Zod validation

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **Database**: PostgreSQL (configured for Neon serverless)
- **ORM**: Drizzle ORM for type-safe database operations
- **Session Management**: PostgreSQL-backed sessions using connect-pg-simple
- **API Design**: RESTful endpoints with JSON responses

### Database Design
- **Primary Database**: PostgreSQL with Drizzle ORM
- **Schema Location**: `shared/schema.ts` for shared types between frontend and backend
- **Migrations**: Managed through Drizzle Kit in `./migrations` directory
- **Connection**: Uses Neon serverless PostgreSQL via `@neondatabase/serverless`

## Key Components

### Core Pages
1. **Home** (`/`) - Landing page with featured inventory and company overview
2. **Inventory** (`/inventory`) - Golf cart listings with filtering capabilities
3. **Rentals** (`/rentals`) - Rental packages and pricing information
4. **Services** (`/services`) - Service offerings and maintenance information
5. **About** (`/about`) - Company history and team information
6. **Contact** (`/contact`) - Contact forms and location details
7. **Financing** (`/financing`) - Financing options and calculators

### Shared Components
- **Navigation** - Responsive header with mobile menu
- **Footer** - Company information and quick links
- **SEO Head** - Dynamic meta tags and structured data
- **UI Components** - Comprehensive set of reusable components from shadcn/ui
- **useScrollToTop Hook** - Global hook for automatic scroll-to-top on page navigation

### Business Features
- **Inventory Management** - Display and categorization of golf carts
- **Contact System** - Lead capture and customer inquiry management
- **Rental Calculator** - Dynamic pricing calculation for different rental periods
- **Financing Calculator** - Payment estimation tools
- **Brand Showcase** - Featured manufacturer information
- **Global Scroll-to-Top** - Automatic page scroll to top on route changes across all devices
- **SEO Optimization** - Complete sitemap.xml with all pages, vehicle images, and town pages; robots.txt allowing full crawling

## Data Flow

### Client-Server Communication
1. **API Requests**: Frontend uses TanStack Query for API calls
2. **Data Fetching**: Server-side data fetching with caching strategies
3. **Form Submissions**: React Hook Form handles form state, Zod validates data
4. **Error Handling**: Centralized error handling with toast notifications

### Database Operations
1. **Schema Definition**: Shared types between frontend and backend
2. **Query Building**: Drizzle ORM provides type-safe database queries
3. **Data Validation**: Zod schemas ensure data integrity
4. **Migrations**: Automated schema changes through Drizzle Kit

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

## Deployment Strategy

### Build Process
- **Frontend**: Vite builds React application to `dist/public`
- **Backend**: esbuild compiles TypeScript server to `dist/index.js`
- **Assets**: Static assets served from `attached_assets` directory

### Environment Configuration
- **Development**: Uses tsx for TypeScript execution with hot reloading
- **Production**: Compiled JavaScript with Node.js runtime
- **Database**: Environment variable `DATABASE_URL` for PostgreSQL connection

### File Structure
```
├── client/          # Frontend React application
│   └── public/      # Static files (sitemap.xml, robots.txt)
├── server/          # Backend Express application
├── shared/          # Shared types and schemas
├── attached_assets/ # Static assets and components
├── migrations/      # Database migration files
└── dist/           # Build output directory
```

### SEO Implementation
- **sitemap.xml**: Comprehensive XML sitemap including all 8 main pages, 2 brand pages, 23 vehicle detail pages, and all 24 Lehigh County municipality pages with proper priority settings and image metadata
- **robots.txt**: Configured to allow all search engines and crawlers full access with 1-second crawl delay and sitemap reference
- **Schema Markup**: Complete structured data implementation across all page types:
  - OrganizationSchema component for business information with LocalBusiness markup
  - VehicleSchema component for individual golf cart product pages with Product schema
  - Updated SEOHead component with enhanced meta tags, Open Graph, and Twitter Card support
  - Location-specific schema for all 24 Lehigh County municipality pages
- **Town Pages**: Complete coverage of all Lehigh County municipalities with local content, optimized for local search intent

## Recent Changes (January 28, 2025)

### Complete Policy Pages Lehigh County Rebranding (January 28, 2025)
- ✅ **All 12 Policy Pages Updated to Lehigh County**: Systematically updated all policy pages from Atlantic County to Lehigh County Golf Carts:
  - **POLICIES**: Terms & Conditions, Return Policy, Privacy Policy
  - **SERVICE POLICIES**: Delivery Policy, Rental Policy, Storage Policy
  - **CONTENT POLICIES**: Publishing Policy, Feedback Policy, Corrections Policy
  - **WORK POLICIES**: Diversity Policy, Ethics Policy, Staffing Report
- ✅ **Complete Website URL Updates**: Changed all website references from AtlanticCountyGolfCarts.com to lehighgolfcarts.com
- ✅ **Contact Information Updates**: Updated all email references from info@AtlanticCountyGolfCarts.com to info@lehighgolfcarts.com
- ✅ **Geographic References**: Updated all county references and service area descriptions from Atlantic County, NJ to Lehigh County, PA
- ✅ **Business Location Updates**: Updated all TIGON Golf Carts locations to Pennsylvania locations:
  - TIGON Golf Carts Pocono Pines: 1712 Pennsylvania 940, Pocono Pines, PA 18350 | (570) 643-0152
  - TIGON Golf Carts Scranton-Wilkes-Barre: 1225 N Keyser Ave #2, Scranton, PA 18504 | (570) 344-4443
- ✅ **Legal References**: Updated governing law sections to reference Lehigh County courts and Pennsylvania regulations
- ✅ **SEO Optimization**: Updated all meta titles, descriptions, and keywords for Lehigh County branding across all policy pages
- ✅ **Complete Content Consistency**: All policy pages now display unified Lehigh County Golf Carts branding and contact information

## Recent Changes (January 28, 2025)

### Complete Lehigh County Golf Carts Branding Update (January 28, 2025)
- ✅ **Site-Wide Logo Update**: Updated logo across all pages with new Lehigh County Golf Carts branding:
  - Updated Navigation component to use new Lehigh County Golf Carts logo PNG
  - Updated SEOHead component with new logo for favicon and social media sharing
  - Updated client/index.html favicon and apple-touch-icon references
  - Updated sitemap.xml logo image references and captions
  - Changed all logo alt text from "Atlantic County" to "Lehigh County Golf Carts"
- ✅ **Favicon and ICO Implementation**: Complete favicon system using new logo:
  - Updated all favicon links (16x16, 32x32, 180x180 apple-touch-icon)
  - Set proper image type and sizes for optimal browser compatibility
  - Updated Open Graph and Twitter Card images for social media sharing
- ✅ **SEO Meta Updates**: Updated social media and search engine branding:
  - Changed default keywords from "Atlantic County" to "Lehigh County"
  - Updated Open Graph site name to "Lehigh County Golf Carts"
  - Updated canonical domain from AtlanticCountyGolfCarts.com to lehighgolfcarts.com

### Complete Vehicle Inventory Update (January 28, 2025)
- ✅ **All 37 Vehicles Added**: Updated complete vehicle inventory with correct TIGON Golf Carts pricing:
  - **6 DENAGO models**: EV CITY ($15,000), EV NOMAD ($8,495), EV NOMAD XL ($8,495), EV ROVER XL ($9,995), EV ROVER XL6 ($11,995), EV ROVER XXL ($11,995)
  - **31 EVOLUTION models**: Including all Carrier, Classic, D3, D5 Maverick, D5 Ranger, D6 Max, Forester, and Turfman series with accurate pricing
- ✅ **External Links Integration**: Added externalUrl field to vehicle schema and data:
  - All vehicles now link to their respective TIGON Golf Carts product pages
  - Schema updated to support external URL field for proper product linking
- ✅ **Price Accuracy**: All vehicle prices match the official TIGON Golf Carts pricing sheet exactly
- ✅ **API Verification**: Confirmed all 37 vehicles are properly served through /api/vehicles endpoint
- ✅ **Schema Compliance**: Updated shared/schema.ts to include externalUrl field for vehicle data structure

### TIGON Golf Carts Pennsylvania Locations Update (January 28, 2025)
- ✅ **Complete Showroom Page Update**: Updated ShowroomPage.tsx with new TIGON Golf Carts Pennsylvania locations:
  - TIGON GOLF CARS POCONO PA: 1712 Pennsylvania 940, Pocono Pines, PA 18350 (570-643-0152)
  - TIGON GOLF CARS SCRANTON-WILKES-BARRE PA: 1225 N Keyser Ave #2, Scranton, PA 18504 (570-344-4443)
  - TIGON GOLF CARTS PENNSYLVANIA: Statewide service (1-844-844-6638)
- ✅ **Enhanced Location Cards**: Added comprehensive location information including:
  - Full addresses, phone numbers, coordinates, and business hours
  - Google Maps links, Facebook pages, YouTube channels for each location
  - Review links and website URLs for easy customer access
  - Responsive grid layout for optimal mobile and desktop viewing
- ✅ **Complete Contact Page Update**: Updated ContactPage.tsx with TIGON Golf Carts branding:
  - Updated contact information with all three Pennsylvania locations
  - Added location-specific phone numbers for Pocono Pines and Scranton locations
  - Changed email to info@tigongolfcarts.com and website to tigongolfcarts.com
  - Updated SEO metadata and page titles for TIGON Golf Carts Pennsylvania
- ✅ **Social Media Integration**: Integrated Facebook and YouTube links where available
- ✅ **Geographic Targeting**: Updated service areas to reflect Pennsylvania statewide coverage

### Complete Mobile Maps Responsiveness Implementation (January 28, 2025)
- ✅ **Universal Mobile Map Responsiveness**: Completed comprehensive mobile responsiveness fixes across all embedded Google Maps:
  - Updated NewAboutPage.tsx iframe from fixed h-96 to responsive h-64 sm:h-80 md:h-96
  - Updated MontgomeryCountyMunicipalityPage.tsx iframe to use responsive classes
  - Updated MontgomeryCountyCommunityPages.tsx iframe from fixed h-96 to responsive classes
  - Verified existing responsive implementations in AboutPage, HomePage, LehighCountyTownPages, TownPage, and AtlanticCountyMunicipalityPage
- ✅ **Consistent Mobile Experience**: All embedded maps now use standardized responsive Tailwind classes:
  - Mobile (default): h-64 (256px height)
  - Tablet (sm): h-80 (320px height)
  - Desktop (md+): h-96 (384px height)
- ✅ **Cross-Platform Compatibility**: Confirmed all map iframes are now mobile-friendly and prevent horizontal scrolling on all devices

### Complete Lehigh County Location-Based Rental Pages Implementation (January 28, 2025)
- ✅ **Comprehensive Location-Based Rental System**: Created complete rental page system for all 25 Lehigh County municipalities:
  - Built LehighCountyLocationRentalPage component with dynamic municipality data and local customization
  - Created individual rental pages for all municipalities: Allentown, Bethlehem, Lower Macungie, South Whitehall, Upper Macungie, Whitehall, Salisbury, North Whitehall, Upper Saucon, Lower Milford, Lynn, Heidelberg, Washington, Weisenberg, Lowhill, Emmaus, Macungie, Catasauqua, Coopersburg, Fountain Hill, Alburtis, Slatington, Coplay
  - Each page includes location-specific data, zip codes, local features, popular uses, and geographic coordinates
- ✅ **Advanced SEO Optimization**: Implemented comprehensive SEO structure for each location:
  - Location-specific meta titles, descriptions, and keywords targeting "[Municipality] golf cart rental"
  - Complete Helmet integration with Open Graph, Twitter Cards, and geographic meta tags
  - Individual canonical URLs and social media optimization for each municipality page
  - AllSchemas integration for structured data with service-specific schema markup
- ✅ **Dynamic Pricing & Features**: Built comprehensive rental plan system:
  - Three-tier pricing structure: Daily ($89), Weekly ($399), Monthly ($999) with clear savings indicators
  - Location-specific delivery messaging and service features for each municipality
  - Professional rental features including insurance, 24/7 support, and maintenance
  - Visual pricing cards with badges, savings calculations, and feature lists
## Recent Changes (January 29, 2025)

### Complete DENAGO & EVOLUTION Brand Pages Lehigh County Update (January 29, 2025)
- ✅ **Complete DENAGO Brand Page Update**: Updated DenagoPage.tsx with comprehensive Lehigh County branding:
  - Updated SEO title, description, and keywords from "Atlantic County | NJ" to "Lehigh County | PA"
  - Changed hero section content to reference "Lehigh County, Pennsylvania" instead of "Atlantic County, New Jersey"
  - Updated brand story to mention "Lehigh County's diverse valley landscapes and suburban communities"
  - Changed service area descriptions from "Pennsylvania's challenging terrain" (was New Jersey)
  - Updated contact sections to reference "Lehigh County Golf Carts" instead of "Atlantic County Golf Carts"
  - Updated "Why Choose DENAGO in Lehigh County?" section with Pennsylvania geographic references
- ✅ **Complete EVOLUTION Brand Page Update**: Updated EvolutionPage.tsx with comprehensive Lehigh County branding:
  - Updated SEO title, description, and keywords from "Atlantic County | NJ" to "Lehigh County | PA"
  - Changed hero section content to reference "Lehigh County, Pennsylvania" instead of "Atlantic County, New Jersey"
  - Updated brand story to mention "Lehigh County's diverse valley landscapes and suburban communities"
  - Changed all service area references from "Atlantic County" to "Lehigh County"
  - Updated "Why Choose EVOLUTION in Lehigh County?" section with Pennsylvania geographic references
  - Changed contact CTA to reference "Lehigh County Golf Carts" instead of "Atlantic County Golf Carts"
- ✅ **Geographic Consistency**: All brand pages now consistently reference Pennsylvania locations and terrain
- ✅ **Complete Domain Integration**: Both brand pages fully integrated with lehighgolfcarts.com canonical URLs
- ✅ **VehicleDetailPage Component Update**: Fixed remaining Atlantic County references in shared VehicleDetailPage component:
  - Updated "Why Choose Atlantic County Golf Carts?" to "Why Choose Lehigh County Golf Carts?"
  - Changed service description from "Atlantic County, New Jersey" to "Lehigh County, Pennsylvania"
  - Updated customer review text and contact CTA to reference Lehigh County Golf Carts
  - Fixed local expertise description to reference "Lehigh County's communities and terrain"

### Vehicle Detail Page Enhancements & SEO Updates (January 29, 2025)
- ✅ **Complete Vehicle Page Image Redesign**: Updated all vehicle detail pages with enhanced visual design:
  - Images now display at 100% width with perfect 1:1 aspect ratio using aspect-square Tailwind class
  - Converted from <img> tags to CSS background-image for better control and styling
  - Added professional background image to entire page with semi-transparent overlay
  - Maintained rounded corners, shadows, and status badges for visual appeal
- ✅ **Enhanced Button Navigation & External Linking**: Improved vehicle page user experience:
  - Increased spacing between action buttons from space-y-3 to space-y-4 for better visual separation
  - Added third button "View Vehicle Details" linking to external TIGON Golf Carts URLs
  - Updated "Get Financing Quote" button to link directly to https://tigongolfcarts.com/apply-for-financing/
  - Changed "Schedule Test Drive" and "Contact Sales Team" buttons to phone links (tel:1-844-844-6638)
  - All external buttons open in new tabs with proper security attributes
- ✅ **Comprehensive SEO File Updates**: Completely rebuilt sitemap.xml and robots.txt for current website:
  - Updated sitemap.xml with correct lehighgolfcarts.com domain and all current pages
  - Added lastmod dates (2025-01-29) and proper priority settings for all URLs
  - Included image metadata with titles, captions, and pricing information for vehicle pages
  - Updated robots.txt with Lehigh County business information and proper sitemap reference
  - Added Eco-Impact Calculator and all policy pages to sitemap structure
- ✅ **Navigation Structure Enhancement**: Reorganized main navigation for better user experience:
  - Moved Eco-Impact Calculator from main navigation to About dropdown menu
  - Added dropdown menu with "About Us" and "Eco-Impact Calculator" options
  - Implemented responsive mobile navigation with organized About section
  - Maintained all existing functionality while improving navigation clarity

## Recent Changes (January 28, 2025)

- ✅ **Location-Specific Content**: Integrated detailed local information for 10 major municipalities:
  - Custom descriptions highlighting local attractions and golf cart use cases
  - Municipality-specific zip codes, coordinates, and geographic targeting
  - Local features including parks, historic sites, community events, and business districts
  - Popular use cases tailored to each community (downtown tours, residential transport, event access)
- ✅ **Complete App.tsx Routing Integration**: Updated routing system with clean URL structure:
  - All 23 rental pages properly routed with /rentals/[municipality-name] URL pattern
  - Replaced old town-based rental system with new location-based approach
  - Clean routing structure matching municipality slugs and names from data file
- ✅ **Mobile-Responsive Design**: Built responsive design system across all rental pages:
  - Mobile-first design with responsive hero sections, pricing cards, and feature lists
  - Professional contact sections with phone/email integration and call-to-action buttons
  - Responsive Google Maps integration and local business information display

## Recent Changes (January 25, 2025)

### Complete Atlantic County to Lehigh County Rebranding (January 25, 2025)
- ✅ **Comprehensive Geographic Rebranding**: Successfully transformed entire platform from Atlantic County, NJ to Lehigh County, PA
- ✅ **24 Lehigh County Municipality Pages**: Created comprehensive town pages for all Lehigh County municipalities:
  - Alburtis, Allentown, Breinigsville, Catasauqua, Center Valley, Coopersburg, Coplay, East Texas
  - Emmaus, Fogelsville, Germansville, Laurys Station, Limeport, Macungie, Neffs, New Tripoli  
  - Old Zionsville, Orefield, Schnecksville, Slatedale, Slatington, Trexlertown, Whitehall, Zionsville
- ✅ **24 Lehigh County Rental Pages**: Built dedicated rental pages for each municipality with local content
- ✅ **Updated SEO and Schema Markup**: Complete AllSchemas component updated with Lehigh County branding:
  - Changed default business name from "Atlantic County Golf Carts" to "Lehigh County Golf Carts"
  - Updated default description to "Premier golf cart dealership in Lehigh County, Pennsylvania"
  - Changed default URL from https://AtlanticCountyGolfCarts.com to https://lehighgolfcarts.com
  - All geographic references updated from New Jersey to Pennsylvania
- ✅ **Streamlined App.tsx Routing**: Clean, focused routing structure for Lehigh County:
  - Removed all Atlantic County and Montgomery County municipality routes
  - Implemented proper `/towns/` and `/rentals/` URL structure for Lehigh County municipalities  
  - Maintained all core functionality (inventory, services, vehicle detail pages)
- ✅ **Complete Business Information Update**: Updated all core components with Lehigh County branding
- ✅ **Geographic Targeting**: Updated all location-based content to target Lehigh Valley region in Pennsylvania

### Comprehensive Schema Markup & SEO Implementation Complete (January 25, 2025)
- ✅ **Comprehensive Schema Markup Implementation**: Successfully implemented 12+ schema types across ALL 70+ pages:
  - **Product Schema**: All 12 individual vehicle detail pages with pricing, specifications, availability
  - **Offer Schema**: Integrated purchase offers, financing options, and pricing across vehicle pages
  - **Service Schema**: Complete service offerings on main services page and location pages
  - **LocalBusiness Schema**: All 27 Atlantic County municipality pages with local business information
  - **Organization Schema**: Company information, contact details, and social media across all pages
  - **AggregateRating Schema**: Customer reviews and ratings integration throughout site
  - **SiteNavigation Schema**: Navigation breadcrumbs and site structure for search engines
  - **Website Schema**: Complete website identity and structure markup
  - **ImageObject Schema**: Professional photography metadata across all pages
  - **Breadcrumb Schema**: Navigation paths and site hierarchy for all pages
  - **Review Schema**: Customer testimonials and feedback integration
  - **Person Schema**: Team member information and business contacts
  - **Place Schema**: Geographic location data for all Atlantic County municipalities
- ✅ **AllSchemas Component Architecture**: Created centralized schema management system:
  - Single AllSchemas component handles all 12+ schema types for consistency
  - Dynamic content generation based on page type and location data
  - Implemented across main pages, vehicle pages, location pages, and rental pages
  - TypeScript integration ensures type safety across all schema implementations
- ✅ **Enhanced Sitemap.xml Implementation**: Comprehensive XML sitemap with advanced SEO features:
  - Complete coverage of all 70+ pages including main pages, vehicle pages, location pages, rental pages, policy pages
  - Enhanced image metadata with titles, captions, geo-locations, and licensing information
  - Support for image, news, and video extensions for future content expansion
  - Proper priority settings and change frequency optimization for search engine crawling
  - Professional vehicle photography with detailed descriptions and Atlantic County geo-tagging
- ✅ **Optimized Robots.txt Configuration**: Professional robots.txt with comprehensive bot permissions:
  - Specific crawl delays and permissions for major search engines (Google, Bing, DuckDuckGo)
  - Social media bot access for Facebook, Twitter, LinkedIn sharing optimization
  - Detailed business information comments for search engine context
  - Asset-specific permissions for CSS, JS, images, and other media files
  - Complete Atlantic County business information and service area documentation
- ✅ **Page Coverage Verification**: Confirmed schema markup implementation across all page types:
  - 8 Main pages (Home, Inventory, About, Services, Rentals, Showroom, Contact, Financing)
  - 2 Brand pages (DENAGO, EVOLUTION)
  - 12 Individual vehicle detail pages (6 DENAGO + 6 EVOLUTION models)
  - 27 Atlantic County municipality location pages
  - 27 Atlantic County municipality rental pages
  - 12 Policy and legal pages
  - All pages now feature comprehensive structured data for enhanced search visibility

### Complete Policy Pages Atlantic County Rebranding (January 25, 2025)
- ✅ **All 12 Policy Pages Updated to Atlantic County**: Systematically updated all policy pages from Montgomery County to Atlantic County Golf Carts:
  - Privacy Policy (PrivacyPolicyPage.tsx), Terms & Conditions, Return Policy, Delivery Policy
  - Rental Policy, Storage Policy, Publishing Policy, Feedback Policy, Corrections Policy  
  - Diversity Policy, Ethics Policy, Staffing Report (all policy pages)
- ✅ **Contact Information Complete Update**: Changed all email references from info@montcogolfcarts.com to info@AtlanticCountyGolfCarts.com
- ✅ **Company Name References**: Updated all business name references throughout policy content from Montgomery County to Atlantic County Golf Carts
- ✅ **Domain Updates**: Changed all website references from montcogolfcarts.com to AtlanticCountyGolfCarts.com
- ✅ **Geographic References**: Updated all county references and service area descriptions from Montgomery County, PA to Atlantic County, NJ
- ✅ **Core Component Updates**: Updated Footer, SEOHead, LocationSchema, and VehicleSchema components with Atlantic County branding
- ✅ **Logo and Favicon Updates**: Updated all logo references from MONTCO Golf Carts to Atlantic County Golf Carts logo
- ✅ **Social Media Branding**: Updated Twitter handles from @MontcoGolfCarts to @AtlanticCountyGolfCarts
- ✅ **Robots.txt Update**: Updated sitemap URL and company information for Atlantic County branding
- ✅ **Schema Markup Updates**: Updated all structured data with Atlantic County location (NJ instead of PA)
- ✅ **Consistent Contact Information**: All policy pages now display unified Atlantic County contact information

### Vehicle Inventory Pricing Fix & Missing Vehicles Added (January 25, 2025)
- ✅ **Critical Inventory Issues Resolved**: Fixed all vehicle pricing and added missing vehicles based on TIGON Golf Carts pricing sheet:
  - Updated all 15 vehicle prices to match current TIGON pricing sheet exactly
  - Added 2 missing EVOLUTION TURFMAN models (TURFMAN 100 at $4,995 and TURFMAN 200 at $5,995)
  - Fixed broken vehicle detail page links by ensuring all vehicles exist in inventory
  - Resolved server/data/vehicles.ts syntax errors that prevented inventory loading
- ✅ **Database Schema Compliance**: Updated vehicle data structure to match shared/schema.ts requirements:
  - Converted from custom vehicle structure to proper Vehicle schema with images array, inStock, isNew fields
  - Updated specifications object to use correct field names (seatingCapacity, batteryType, chargingTime, payload)
  - Fixed storage.ts import errors and variable naming conflicts
- ✅ **API Connectivity Restored**: Resolved all server-side issues preventing inventory page from loading:
  - Fixed import/export mismatches in server/storage.ts and server/data/vehicles.ts
  - Confirmed API endpoints returning correct data with updated pricing
  - All 15 vehicles now properly served via /api/vehicles endpoint
- ✅ **Complete Vehicle Inventory**: Now includes all vehicles from pricing sheet:
  - 6 DENAGO models: EV CITY ($15,000), EV NOMAD ($8,495), EV NOMAD XL ($8,495), EV ROVER XL ($9,995), EV ROVER XL6 ($11,995), EV ROVER XXL ($11,995)
  - 9 EVOLUTION models: D5 RANGER 4 PLUS ($9,595), D5 RANGER 6 PLUS ($11,595), D5 MAVERICK 4 PLUS ($9,995), CLASSIC 4 PLUS ($6,995), CARRIER 6 PLUS ($9,595), D6 MAX XT4 ($15,595), TURFMAN 100 ($4,995), TURFMAN 200 ($5,995)
- ✅ **User Confirmation**: Inventory page verified working with correct pricing display

### Complete Pricing Update with External Links (January 25, 2025)
- ✅ **Updated All Vehicle Pricing**: Applied current pricing from official TIGON Golf Carts pricing sheet:
  - DENAGO EV CITY: $15,000 (updated from $18,999)
  - DENAGO EV NOMAD: $8,495 (updated from $22,999)
  - DENAGO EV NOMAD XL: $8,495 (updated from $24,999)
  - DENAGO EV ROVER XL: $9,995 (updated from $26,999)
  - DENAGO EV ROVER XL6: $11,995 (updated from $28,999)
  - DENAGO EV ROVER XXL: $11,995 (updated from $31,999)
  - EVOLUTION D5 RANGER 4 PLUS: $9,595 (updated from $16,999)
  - EVOLUTION D5 RANGER 6 PLUS: $11,595 (updated from $19,999)
  - EVOLUTION D5 MAVERICK 4 PLUS: $9,995 (updated from $17,999)
  - EVOLUTION CLASSIC 4 PLUS: $6,995 (updated from $14,999)
  - EVOLUTION CARRIER 6 PLUS: $9,595 (updated from $21,999)
  - EVOLUTION D6 MAX XT4: $15,595 (updated from $24,999)
- ✅ **External Links Verified**: Confirmed all vehicle detail pages use correct tigongolfcarts.com URLs
- ✅ **Brand Page Pricing Updates**: Updated DENAGO and EVOLUTION brand pages with current pricing
- ✅ **Added EVOLUTION Series Pricing Display**: Enhanced EVOLUTION brand page with pricing information for all series
- ✅ **Inventory Page Domain Updates**: Updated inventory page breadcrumbs and SEO to use AtlanticCountyGolfCarts.com domain
- ✅ **DENAGO Vehicle Drive Type Correction**: Updated all 6 DENAGO vehicle pages to show "2x4" drive type instead of "All-Wheel Drive" for accurate specifications

## Recent Changes (January 25, 2025)

### Brand Pages Atlantic County Rebranding (January 25, 2025)
- ✅ **DENAGO Page Complete Atlantic County Update**: Updated all geographic and business references:
  - Changed SEO title, description, and keywords from Montgomery County PA to Atlantic County NJ
  - Updated canonical URL from montcogolfcarts.com to AtlanticCountyGolfCarts.com
  - Changed all hero and content references from Montgomery County, Pennsylvania to Atlantic County, New Jersey
  - Updated brand story to reference "Atlantic County's diverse coastal and suburban landscapes"
  - Changed service area descriptions from Montgomery County to Atlantic County
  - Updated contact sections to reference "Atlantic County Golf Carts"
- ✅ **EVOLUTION Page Complete Atlantic County Update**: Updated all geographic and business references:
  - Changed SEO title, description, and keywords from Montgomery County PA to Atlantic County NJ  
  - Updated canonical URL from montcogolfcarts.com to AtlanticCountyGolfCarts.com
  - Changed all hero and content references from Montgomery County, Pennsylvania to Atlantic County, New Jersey
  - Updated brand story to reference "Atlantic County's diverse coastal and suburban communities"
  - Changed service area descriptions from Montgomery County to Atlantic County
  - Updated contact sections to reference "Atlantic County Golf Carts"
- ✅ **Inventory Page Background Image Updates**: Updated inventory page hero sections with new Atlantic County Golf Carts showroom image:
  - Updated both InventoryPage.tsx and NewInventoryPage.tsx with new background image
  - Standardized NewInventoryPage hero section to use py-20 padding for consistency
  - Updated SEO image references to use the new professional showroom photograph

### Hero Section Standardization (January 25, 2025)
- ✅ **Consistent Hero Section Sizing**: Standardized all hero sections across the entire website to use uniform `py-20` padding:
  - Updated all main pages: HomePage, AboutPage, ServicesPage, ShowroomPage
  - Updated all 27 Atlantic County municipality pages  
  - Updated all 27 Atlantic County rental pages
  - Updated all individual vehicle detail pages (DENAGO and EVOLUTION series)
  - All hero sections now provide consistent visual experience with proper vertical spacing
- ✅ **Background Image Updates**: Replaced all hero background images with new Atlantic County Golf Carts showroom photograph:
  - Updated hero backgrounds across all main pages, location pages, rental pages, and vehicle pages
  - Updated SEO metadata and sitemap.xml references to new background image
  - Consistent professional Atlantic County Golf Carts branding throughout the site

## Recent Changes (January 24, 2025)

### Complete Policy Pages Montgomery County Rebranding (January 24, 2025 - Evening)
- ✅ **All 11 Policy Pages Updated**: Systematically updated all policy pages from Berks County to Montgomery County Golf Carts:
  - Terms & Conditions, Return Policy, Privacy Policy (main policies)
  - Delivery Policy, Rental Policy, Storage Policy (service policies)
  - Publishing Policy, Feedback Policy, Corrections Policy (content policies)
  - Diversity Policy, Ethics Policy, Staffing Report (work policies)
- ✅ **SEO Optimization**: Updated all meta titles, descriptions, and keywords for Montgomery County branding
- ✅ **Contact Information Updates**: Changed all email references from info@berksgolfcarts.com to info@montcogolfcarts.com
- ✅ **Company Name References**: Updated all business name references throughout policy content
- ✅ **Domain Updates**: Changed all website references from berksgolfcarts.com to montcogolfcarts.com
- ✅ **Geographic References**: Updated all county references and service area descriptions
- ✅ **Terms of Service Page**: Fixed governing law section to reference Montgomery County courts
- ✅ **Robots.txt Update**: Updated sitemap URL and company information for Montgomery County branding
- ✅ **Municipality Count Correction**: Updated delivery policy from 72 to 62 Montgomery County municipalities
- ✅ **Consistent Contact Information**: All policy pages now display unified phone number 1-844-844-6638 and Montgomery County locations

### Complete Montgomery County Rebranding (January 24, 2025 - Evening)
- ✅ **Domain Migration**: Updated all references from berksgolfcarts.com to montcogolfcarts.com
- ✅ **Geographic Rebranding**: Changed all location references from Berks County, PA to Montgomery County, PA
- ✅ **Homepage Updates**: Complete Montgomery County branding with updated hero section, company description, and service areas
- ✅ **Services Page Updates**: Updated to "Montgomery County Golf Cart Services" with local service area listings
- ✅ **About Page Rebranding**: Complete rewrite focusing on Montgomery County heritage and 62 municipalities served
- ✅ **Contact Page Updates**: Updated all contact information to info@montcogolfcarts.com and Montgomery County branding
- ✅ **Town Pages Creation**: Built comprehensive SEO-optimized pages for 16+ major Montgomery County communities:
  - King of Prussia, Lansdale, Norristown, Pottstown, Abington, Ambler, Ardmore, Audubon
  - Blue Bell, Bridgeport, Conshohocken, Fort Washington, North Wales, Plymouth Meeting
  - Royersford, Willow Grove with individual routing and local SEO optimization
- ✅ **Phone Number Update**: Changed main contact from (215) 855-6400 to (267) 645-6271 for Montgomery County
- ✅ **SEO Optimization**: Updated all meta tags, descriptions, and canonical URLs for montcogolfcarts.com domain
- ✅ **Clean Deployment**: Resolved all routing conflicts and compilation errors for seamless Montgomery County operation
- ✅ **Cleanup of Old Files**: Removed all unused Berks County pages, components, and data files:
  - Deleted client/src/data/berksCountyMunicipalities.ts
  - Deleted client/src/components/BerksCountyMunicipalityPage.tsx  
  - Deleted client/src/pages/towns/NewBerksCountyTownPages.tsx
  - Deleted client/src/pages/rentals/BerksCountyMunicipalityRentals.tsx
  - Removed duplicate Montgomery County town page files
  - Updated sitemap.xml to replace all berksgolfcarts.com references with montcogolfcarts.com
  - Fixed remaining Berks County references in DenagoPage.tsx
- ✅ **Homepage Municipality Section Update**: Replaced the entire "Golf Carts for Every Berks County Municipality" section with Montgomery County municipalities:
  - Updated section title and description for Montgomery County
  - Replaced all 24 old Berks County municipality links with 24 major Montgomery County communities
  - Included King of Prussia, Norristown, Lansdale, Pottstown, Abington, Conshohocken, and Main Line communities
  - Updated "About Berks County Golf Carts" section to "About Montgomery County Golf Carts"
  - Replaced embedded map from Berks County to Montgomery County
  - Updated main contact phone number from 1-844-844-6638 to (267) 645-6271
  - Changed footer text to reference "62 Montgomery County municipalities"
- ✅ **Complete Municipality List Addition**: Added comprehensive list of all 99 Montgomery County municipalities to homepage:
  - Replaced limited 24 municipality display with complete list from Abington to Zieglerville
  - Includes all major communities: King of Prussia, Norristown, Lansdale, Main Line areas (Ardmore, Bryn Athyn, Gladwyne)
  - Added smaller communities like Bala Cynwyd, Elkins Park, Lafayette Hill, Spring House, Wyncote, Wynnewood
  - Optimized grid layout for better display of 99+ municipality links
  - Each municipality link connects to its respective page for local SEO optimization
- ✅ **Complete Municipality Pages Built**: Created all missing pages for the 99 Montgomery County communities:
  - Built 37+ additional community pages for unincorporated communities and neighborhoods
  - Created MontgomeryCountyCommunityPages.tsx with dedicated pages for places like Bala Cynwyd, Elkins Park, Lafayette Hill, Spring House, Wyncote, Wynnewood, etc.
  - Added full routing support in App.tsx for all 99 communities with clean URL structure
  - Includes both official municipalities (boroughs/townships) and unincorporated communities
  - All pages feature proper SEO optimization, local business information, and parent municipality references
  - Complete coverage from Abington to Zieglerville with working navigation
- ✅ **Location-Specific Google Maps Integration**: Updated all municipality and community pages with proper embedded Google Maps:
  - Created googleMaps utility function for generating location-specific embed URLs
  - Updated MontgomeryCountyMunicipalityPage component to show correct location maps for each municipality
  - Updated MontgomeryCountyCommunityPages component to show specific community locations
  - Each page now displays accurate Google Maps for that specific location rather than generic Montgomery County map
  - All 99 community pages now have properly targeted geographic information
- ✅ **Updated Hero Background Images**: Replaced hero background image across all main pages with new Montgomery County Golf Carts showroom image:
  - Updated HomePage hero section with new modern golf cart dealership interior image  
  - Updated ShowroomPage hero section with same professional showroom background
  - Updated NewAboutPage hero import and background to use new dealership image
  - Updated NewServicesPage hero section with new background image
  - All hero sections now feature consistent, professional Montgomery County Golf Carts branding
- ✅ **Updated Site Logo and Favicon**: Replaced all logo references with new MONTCO Golf Carts logo:
  - Updated Navigation component to use new MONTCO Golf Carts logo image
  - Updated SEOHead component favicon and apple-touch-icon references
  - Updated client/index.html favicon and apple-touch-icon links
  - Updated sitemap.xml logo image reference
  - Removed old Berks County logo references
  - All pages now display consistent MONTCO Golf Carts branding with new logo as favicon
- ✅ **Updated Phone Number CTA**: Changed main contact phone number from (267) 645-6271 to 1-844-844-6638 across all pages:
  - Updated HomePage main contact section phone number
  - Updated MontgomeryCountyCommunityPages business phone number
  - Updated EvolutionPage call-to-action buttons (both hero and contact sections)  
  - Updated ContactPage main line contact info and SEO description
  - Updated DenagoPage call-to-action buttons (both hero and contact sections)
  - All call-to-action buttons and contact sections now display the unified 1-844-844-6638 number
- ✅ **Complete Footer Montgomery County Update**: Updated footer component for full Montgomery County branding:
  - Changed company description from "Berks County's premier" to "Montgomery County's premier golf cart dealership"
  - Updated email from info@berksgolfcarts.com to info@montcogolfcarts.com throughout footer
  - Replaced municipality section title from "Berks County Municipalities We Serve" to "Montgomery County Municipalities We Serve"
  - Integrated Montgomery County municipalities data to display first 32 municipalities with proper links
  - Updated copyright from "Berks County Golf Carts" to "Montgomery County Golf Carts"
  - Changed footer tagline to reference "62 Montgomery County municipalities"
  - Added Evolution and Denago brand pages to footer navigation links
  - All footer links now properly connect to Montgomery County pages and services
- ✅ **Fixed Location Page Button Styling**: Updated button colors across all Montgomery County location pages:
  - Changed "Browse Golf Carts" buttons from white to theme-orange background with white text
  - Updated "Rental Services" and "Contact Us Today" buttons to white background with blue text
  - Applied consistent styling to both MontgomeryCountyMunicipalityPage and MontgomeryCountyCommunityPages components
  - All 62 official municipalities and 37+ community pages now have proper orange/blue button color scheme
- ✅ **Complete Phone Number Standardization**: Updated phone number from (267) 645-6271 to 1-844-844-6638 across all location pages:
  - Updated MontgomeryCountyMunicipalityPage component businessPhone variable
  - Verified all rental pages already use correct unified phone number 1-844-844-6638
  - Confirmed no remaining instances of old phone number (267) 645-6271 anywhere in the codebase
  - All 62 municipality pages and 37+ community pages now display consistent contact information
- ✅ **Complete Rental Service Integration**: Established comprehensive rental page linking across all location pages:
  - Verified 62 official municipality pages properly link to their rental services (pattern: /municipality-name-golf-carts/rentals)
  - Created 15 major community rental pages for key unincorporated communities (King of Prussia, Ardmore, Blue Bell, etc.)
  - Updated community pages to link to rental services instead of generic contact page
  - Built CommunityRentalPage component with full pricing structures and service features
  - Added all community rental routes to App.tsx routing system
  - All location pages now have functional "Rental Services" buttons linking to dedicated rental pages
- ✅ **Inventory Page Button Text Fix**: Fixed white text visibility issue on inventory page:
  - Changed both buttons in "Can't Find What You're Looking For?" section to white background with blue text
  - Updated phone number from (732) 908-7166 to unified 1-844-844-6638 contact number
  - Ensured proper text contrast across all inventory page buttons
  - Completed Montgomery County branding updates on both InventoryPage and NewInventoryPage files
- ✅ **Showroom Page Montgomery County Rebranding**: Updated complete showroom page for Montgomery County Golf Carts:
  - Changed all Berks County references to Montgomery County throughout page content
  - Added new TIGON Golf Carts Philadelphia location with coordinates 40.0024979,-75.1180146
  - Updated SEO title, description, and canonical URL to montcogolfcarts.com domain
  - Changed grid layout to accommodate 4 locations (Poconos, Hatfield, Philadelphia, Online)
  - Updated location description from "Three convenient locations" to "Four convenient locations"
  - All locations now display unified 1-844-844-6638 phone number for Philadelphia and Online locations
- ✅ **Showroom Cards Visual Enhancement**: Improved location card design and layout:
  - Reduced heading size from text-2xl to text-lg for better proportions
  - Made stars smaller (w-4 h-4) and closer together for cleaner appearance
  - Reduced all content text sizes for better density and readability
  - Made buttons smaller with text-xs for more compact design
  - Centered social media icons and made them smaller (w-4 h-4)
  - Added h-full class to cards for consistent height alignment
  - Improved spacing and reduced gaps throughout the cards
- ✅ **Complete About Page Montgomery County Update**: Fixed entire about page from Berks County to Montgomery County:
  - Updated SEO title, description, and keywords for Montgomery County branding
  - Replaced hero section content and municipality count (62 vs 72)
  - Rewrote "Our Story" section focusing on Montgomery County's affluence, Valley Forge history, King of Prussia Mall, and Main Line communities
  - Fixed Google Maps embed to properly display Montgomery County
  - Updated service area sections to Northern, Central, Eastern, and Western Montgomery County regions
  - Replaced all municipality listings with actual Montgomery County municipalities from data file
  - Updated contact email to info@montcogolfcarts.com
  - Changed all team member descriptions to reference Montgomery County service
- ✅ **Updated DENAGO and EVOLUTION Brand Pages**: Completed Montgomery County rebranding for both brand pages:
  - Updated SEO titles, descriptions, and keywords from Bucks County to Montgomery County
  - Changed hero section content to reference Montgomery County service area
  - Updated brand story sections to mention Montgomery County communities
  - Changed all contact references from "Bucks County Golf Carts" to "Montgomery County Golf Carts"
  - Fixed service area descriptions to reflect Montgomery County geography
  - Updated all call-to-action sections with Montgomery County branding

## Recent Changes (January 24, 2025)

### Mobile Responsiveness & Thank You Page Updates (January 24, 2025)
- ✅ **Mobile Homepage Optimization**: Fixed "About Berks County Golf Carts" section mobile sizing
  - Responsive text sizing: 2xl mobile, 3xl tablet, 4xl desktop for headings
  - Optimized spacing and layout for mobile devices
  - Statistics section (500+ customers, 15+ years) properly sized for mobile
  - Button responsiveness improved (full width mobile, auto desktop)
- ✅ **Google Maps Mobile Fix**: Fixed embedded map overflow issues on mobile
  - Removed fixed dimensions that caused horizontal scrolling
  - Added responsive classes: w-full with h-64 mobile, h-80 tablet, h-96 desktop
  - Map now properly fits all screen sizes without overflow
- ✅ **Contact Information Corrections**: Updated homepage contact section
  - Removed incorrect Ocean County locations
  - Added proper TIGON Golf Carts Hatfield and Poconos locations
  - Updated phone numbers and addresses to match business locations
  - Color scheme updated to use theme-orange branding
- ✅ **Thank You Page Complete Rebranding**: Updated /thank-you page for Berks County
  - Changed all Ocean County references to Berks County Golf Carts
  - Added TIGON Golf Carts branding and team references
  - Updated SEO meta tags and descriptions for Berks County
  - Added service area information highlighting 72 Berks County municipalities
  - Included both TIGON locations (Hatfield and Poconos) with contact details
  - Updated navigation links to relevant services (removed financing, added services)
- ✅ **Contact Form Verification**: Confirmed contact form functionality
  - API endpoint working properly with successful submissions
  - Form validates and processes data correctly
  - Successful redirect to /thank-you page after submission
  - Backend logging contact information for business follow-up

## Recent Changes (January 23, 2025)

### Comprehensive Policy Pages Implementation (January 23, 2025 - Night)
- ✅ **Complete Policy Page Structure Created**: Built 11 comprehensive policy pages organized by categories:
  - **POLICIES**: Terms & Conditions, Return Policy, Privacy Policy
  - **SERVICE POLICIES**: Delivery Policy, Rental Policy, Storage Policy  
  - **CONTENT POLICIES**: Publishing Policy, Feedback Policy, Corrections Policy
  - **WORK POLICIES**: Diversity Policy, Ethics Policy, Staffing Report
- ✅ **Professional Content Development**: Each policy page includes:
  - Comprehensive coverage of business practices and procedures
  - SEO-optimized titles, descriptions, and meta tags
  - Professional layout with consistent branding and navigation
  - TIGON Golf Carts contact information and locations
  - Legal compliance and industry best practices
- ✅ **Complete Routing Integration**: Added all 11 policy routes to App.tsx with /policies/[policy-name] URL structure
- ✅ **Footer Navigation Enhancement**: Updated Footer component with organized policy links:
  - Desktop: 6-column layout with categorized policy sections
  - Mobile: Responsive design with key policy links
  - Clear categorization: POLICIES, SERVICE POLICIES, CONTENT POLICIES, WORK POLICIES

### Complete Municipality Rental Pages Implementation (January 23, 2025 - Evening)
- ✅ **Comprehensive Rental Sub-Pages Created**: Built 72 individual rental pages for all Berks County municipalities as sub-pages
- ✅ **SEO-Optimized Templates**: Created MunicipalityRentalPage component with location-specific SEO optimization:
  - Location-specific titles, descriptions, and keywords for each municipality
  - Individual pricing structures for 4-seater, 6-seater, and utility golf carts
  - Local delivery messaging and service area coverage
- ✅ **Complete Routing System**: Added all 72 rental routes to App.tsx with /[municipality]/rentals URL structure
- ✅ **Business Information Integration**: All rental pages include TIGON Golf Carts locations and consistent contact information
- ✅ **Enhanced User Experience**: Location-aware content, local knowledge sections, and Pennsylvania Dutch Country references

### Complete Rebranding: Bucks County → Berks County
- ✅ **Domain Migration**: Updated all references from bucksgolfcarts.com to lehighgolfcarts.com
- ✅ **Complete Domain Cleanup**: Systematically removed all bucksgolfcarts.com references throughout the entire codebase:
  - Updated SchemaMarkup.tsx with Lehigh County business information and lehighgolfcarts.com URLs
  - Updated DenagoEvCity.tsx vehicle page with Lehigh County branding and correct canonical URL
  - Updated social media links to use lehighgolfcarts.com handles
  - Updated geographic coordinates to Lehigh County location (40.6023, -75.4714)
  - Verified sitemap.xml and robots.txt use only lehighgolfcarts.com domain
  - Confirmed vehicle database uses correct TIGON Golf Carts external URLs
  - **CRITICAL FIX**: Updated root sitemap.xml file that contained 108+ AtlanticCountyGolfCarts.com references
  - Replaced all domain references from AtlanticCountyGolfCarts.com to lehighgolfcarts.com
  - Updated all geographic references from "Atlantic County, New Jersey" to "Lehigh County, Pennsylvania"
  - Updated lastmod dates from 2025-01-25 to 2025-01-29 across 87 sitemap entries
  - Confirmed 110 lehighgolfcarts.com references now properly in sitemap.xml
- ✅ **Geographic Rebranding**: Changed all location references from Bucks County, PA to Berks County, PA
- ✅ **Component Updates**: 
  - Renamed BucksCountyTownPage to BerksCountyTownPage with proper Berks County municipalities
  - Updated OrganizationSchema with new domain, social media URLs, and Berks County location data
  - Updated VehicleSchema and SEOHead components for new branding
- ✅ **Municipality Data**: Replaced 56 Bucks County municipalities with actual Berks County municipalities:
  - 19 Cities/Boroughs: Reading, Boyertown, Fleetwood, Hamburg, Kutztown, etc.
  - 33 Townships: Alsace, Bern, Bethel, Brecknock, Caernarvon, etc.
- ✅ **SEO & Content Updates**:
  - Updated HomePage hero section and titles
  - Updated NewAboutPage service areas and municipality listings
  - Updated sitemap.xml with berksgolfcarts.com domain
  - Updated robots.txt with new company information
  - Updated legal pages (Terms of Service, Privacy Policy)
- ✅ **Routing System**: Updated App.tsx with all new Berks County town page routes
- ✅ **Municipality Pages Rebuild**: Completely replaced old location system with 72 new Berks County municipalities:
  - 1 City: Reading
  - 27 Boroughs: Bally, Bechtelsville, Bernville, Birdsboro, Boyertown, Centerport, Fleetwood, Hamburg, Kenhorst, Kutztown, Laureldale, Leesport, Lenhartsville, Lyons, Mohnton, Mount Penn, New Morgan, Robesonia, St. Lawrence, Shillington, Shoemakersville, Sinking Spring, Topton, Wernersville, West Reading, Womelsdorf, Wyomissing
  - 44 Townships: Albany, Alsace, Amity, Bern, Bethel, Brecknock, Caernarvon, Centre, Colebrookdale, Cumru, District, Douglass, Earl, Exeter, Greenwich, Heidelberg, Hereford, Jefferson, Longswamp, Lower Alsace, Lower Heidelberg, Maidencreek, Marion, Maxatawny, Muhlenberg, North Heidelberg, Oley, Ontelaunee, Penn, Perry, Pike, Richmond, Robeson, Rockland, Ruscombmanor, South Heidelberg, Spring, Tilden, Tulpehocken, Union, Upper Bern, Upper Tulpehocken, Washington, Windsor
- ✅ **Municipality Page Features**: Each page includes Google Maps embed, business hours, contact info, and SEO optimization
- ✅ **Updated Sitemap**: Complete sitemap.xml with all 72 new municipality pages with proper SEO structure
- ✅ **Home Page & Footer Updates**: Updated home page locations section and footer with new Berks County municipalities and proper links to all 72 location pages
- ✅ **Logo & Favicon Replacement**: Replaced all logo and favicon references with new Berks County Golf Carts image across all pages including main navigation, SEOHead component, index.html, and sitemap.xml
- ✅ **Hero Background Images Updated**: Replaced all hero section background images across the entire website with new modern golf cart dealership photograph (a-photograph-of-a-modern-golf-cart-deale_OO82J1mtQEyokt1GsD08YQ_vk-WDImPSSq1axdn5SN7Mw_1753301595303.png):
  - Updated HomePage, AboutPage, ServicesPage, ShowroomPage hero sections
  - Updated all 25+ vehicle detail pages (both Denago and Evolution series)
  - Enhanced visual consistency and professional appearance throughout the site

The application follows a monorepo structure with clear separation between frontend, backend, and shared code. The build system is optimized for both development and production deployment, with TypeScript providing type safety across the entire stack.
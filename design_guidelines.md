# Design Guidelines: Agence Ydidi - Luxury Moroccan Car Rental Website

## Design Approach
**Reference-Based Luxury Approach**: Premium automotive/travel experiences inspired by Airbnb (booking flow), Mercedes-Benz (luxury automotive presentation), and Booking.com (multi-language, destination-focused design). Infused with authentic Moroccan cultural elements through subtle geometric patterns (zellige), elegant bilingual typography, and premium materials aesthetic.

## Core Design Principles
- **Luxury & Authenticity**: Every element must convey premium quality while celebrating Moroccan heritage
- **Bilingual Excellence**: Perfect Arabic (RTL) and French implementation with seamless language switching
- **Trust & Transparency**: Clear pricing, comprehensive information, professional imagery
- **Conversion-Focused**: Strategic CTAs, smooth booking wizard, urgency elements

## Typography Hierarchy

**Primary Typeface (Headings)**: Elegant serif or sophisticated sans-serif with strong visual presence
- Hero Headlines: Very large (text-5xl to text-7xl), bold weight, dramatic line height
- Section Titles: Large (text-4xl to text-5xl), semibold, generous spacing
- Card Headers: Medium (text-2xl to text-3xl), medium weight

**Secondary Typeface (Body)**: Clean, highly readable sans-serif
- Body Text: Base to text-lg, regular weight, optimal line height (1.6-1.8)
- Captions/Labels: Small (text-sm to text-base), medium weight
- Price Display: Extra large (text-3xl to text-4xl), bold, golden emphasis

**Arabic Typography**: Use Google Fonts' Arabic-optimized families with proper RTL support and kashida handling

## Layout System

**Spacing Primitives**: Use Tailwind units of 4, 6, 8, 12, 16, 20, 24, 32 for consistent rhythm
- Section Padding: py-20 to py-32 desktop, py-12 to py-16 mobile
- Component Spacing: gap-6 to gap-8 for grids, space-y-4 to space-y-6 for stacks
- Container Max-Width: max-w-7xl for full sections, max-w-6xl for content areas

**Grid Systems**:
- Hero: Full viewport (90vh minimum) with centered content overlay
- Vehicle Catalog: 4 columns desktop (lg:grid-cols-4), 2 tablet (md:grid-cols-2), 1 mobile
- Features/Benefits: 4 columns desktop (lg:grid-cols-4), 2 tablet, 1 mobile
- Testimonials: 3 columns desktop (lg:grid-cols-3), scrollable carousel mobile
- Destinations: 3 columns with photo cards

## Component Library

### Header (Sticky)
- Logo with Arabic calligraphy element (left/right depending on language)
- Horizontal navigation with icons and bilingual labels
- Language toggle (AR/FR) with animated flag transition
- "Réservation Express" CTA button with pulsing animation
- Hamburger menu for mobile with full-screen overlay
- Glass morphism effect on scroll (backdrop-blur-lg, semi-transparent background)

### Hero Section
- Fullscreen video background or image carousel (3-5 high-quality images)
- Moroccan zellige pattern overlay (SVG, low opacity 10-15%)
- Centered bilingual slogans with dramatic typography
- Three prominent CTAs in horizontal layout (primary gold, secondary bordered, tertiary accent)
- Animated statistics counters below (4 metrics: clients, vehicles, cities, rating)
- Quick search bar with dropdowns (departure city, return city, dates, vehicle type)

### Vehicle Cards (Catalog)
- Large product image with 3-5 image carousel
- Vehicle name and year badge
- Prominent daily price display with golden highlight
- Status badges: "Populaire", "Nouveau", "Promo -20%" (top-right corner)
- Specification grid with icons (transmission, fuel, seats, A/C, features)
- Star rating display
- Dual CTAs: "Réserver" (primary) and "Détails" (secondary)
- 3D hover lift effect (transform, shadow)
- Modal overlay for detailed view with full gallery

### Booking Wizard (Multi-Step Form)
- Progress indicator (4-5 steps with visual bar)
- Step 1: Vehicle selection grid with filters (category, transmission, price range)
- Step 2: Interactive calendar, city autocomplete with 15 destinations
- Step 3: Optional add-ons checkboxes (GPS +50 DH, baby seat +30 DH, driver +500 DH/day, premium insurance +100 DH/day)
- Step 4: Client information form with validation (name, email, phone, WhatsApp, ID)
- Step 5: Summary with itemized pricing breakdown
- Real-time total calculation display (sticky bottom bar)
- Payment method selection (cash, online, transfer)
- Confirmation screen with reservation number and simulated PDF download

### Features/Benefits Grid
- 8 cards in 4x2 layout (desktop), 2x4 (tablet), 1x8 (mobile)
- Icon at top (large, golden accent)
- Bold title
- Short description (2-3 lines)
- 3D hover rotation effect
- Glassmorphism card backgrounds

### Destinations Section
- Interactive cards with high-quality location photos
- City name overlay
- Short description (50-75 words)
- Travel time from Khénifra
- Hover zoom effect on images

### Testimonials Slider
- Auto-rotating carousel (6-second intervals)
- Client avatar (circular, 80x80px)
- Name and city label
- 5-star rating display
- Bilingual testimonial text (120-150 words)
- Vehicle rented badge
- "Verified" trust indicator
- Manual navigation arrows + dot indicators

### Tarifs Section
- Comparison table: rows (vehicle categories), columns (1 day, 3 days, 7 days, 30 days)
- Highlighted "best value" column
- Special offers cards with countdown timers (Ramadan -25%, Weekend deal, Monthly -30%)
- Animated promo code display
- "Best price guarantee" badge

### FAQ Accordion
- 15+ questions organized by category
- Arabic/French toggle
- Smooth expand/collapse animations
- Search functionality
- Icon indicators (+ when closed, - when open)

### Contact Section
- Two-column layout: Form (left) + Info (right)
- Form with dropdown request type (reservation, info, complaint, partnership)
- File upload for documents (driver's license, ID)
- Contact details with animated icons (address, phone, mobile/WhatsApp, email, hours)
- Embedded Google Maps (centered on Khénifra)
- Social media buttons (Facebook, Instagram, WhatsApp, TikTok, YouTube)

### Footer
- Four-column layout (About, Quick Links, Our Vehicles, Contact)
- Logo and short description
- Comprehensive navigation links
- Social icons
- Sub-footer with copyright (bilingual), payment badges (Cash, Visa, Mastercard), trust indicators (SSL, data protection)

### Floating Widgets
- WhatsApp button (bottom-right, green with pulse, +212 6XX-XXXXXX)
- Quick call button (bottom-left, red)
- Chatbot launcher "Yassine" (animated assistant icon)
- Scroll-to-top button (appears after 500px scroll)
- "We're online" badge with green dot

### Popups/Overlays
- Welcome modal (dismissible after 3 seconds)
- Cookie consent banner (GDPR compliant)
- Special offer popup (appears after 10 seconds, -10% newsletter signup)
- Exit intent popup (triggered on mouse leave, last-chance promo)

## Animations & Interactions
- Parallax scrolling on hero background
- 3D card tilts on hover (transform perspective)
- Smooth fade-in animations on scroll (stagger children)
- Pulsing glow on primary CTAs
- Number counter animations (statistics)
- Smooth page transitions between sections
- Lazy loading with skeleton placeholders
- Glass morphism effects (backdrop-blur with transparency)
- Micro-interactions: button scale on click, icon bounces, tooltip reveals

## Responsive Behavior
- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px), 2xl (1536px)
- Hero: 60vh mobile, 90vh desktop
- Navigation: Hamburger menu mobile, horizontal desktop
- Grids: Stack to single column on mobile, expand on larger screens
- Touch-friendly tap targets (min 44x44px)

## Bilingual RTL/LTR Implementation
- Automatic direction switching (dir="rtl" for Arabic, dir="ltr" for French)
- Mirrored layouts in RTL (navigation right-to-left, icons flipped)
- Language preference stored in localStorage
- Smooth transition animations between languages
- Proper text alignment (text-right for RTL, text-left for LTR)

## Images Required

**Hero Section**: Fullscreen carousel with 3-5 images
- Luxury vehicles on scenic Moroccan roads (Atlas Mountains backdrop)
- Desert landscapes with premium SUVs
- Coastal drives (Essaouira/Agadir)
- Modern cities (Casablanca/Rabat skylines)
- Cultural landmarks with vehicles

**Vehicle Catalog**: 20+ car photos (3-5 angles each)
- Professional studio shots with Moroccan desert/mountain backgrounds
- Interior dashboard views
- Side profile, front three-quarter, rear views

**Destinations**: 15 city photos
- Iconic landmarks and panoramic views for each city

**About/Team**: 3-5 professional photos
- Office exterior in Khénifra
- Team members (diverse, professional)
- Service delivery moments

**Testimonials**: 10+ client avatars (diverse, authentic)

**Blog**: 3 featured article images (high-quality travel photography)

All images should convey premium quality, cultural authenticity, and professional service excellence.
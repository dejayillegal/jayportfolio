# Design Guidelines: Jayakumar M - Futuristic Portfolio

## Design Approach
**Reference-Based**: Drawing inspiration from modern tech portfolios with dark themes (Linear, Stripe, Vercel) combined with cyberpunk/futuristic aesthetics. Focus on visual impact, premium feel, and cutting-edge presentation.

## Core Visual Identity

### Color Palette
- **Background**: #03060A (deep space black)
- **Panel/Surface**: #071018 (dark slate)
- **Neon Accent**: #00ffd1 (cyan)
- **Text**: Slate-100 for body, white for headings
- **Glassmorphism**: rgba(255,255,255,0.02) with 8px backdrop blur

### Typography
- **Display/Headings**: Poppins (bold, uppercase for name/titles, tight letter-spacing)
- **Body**: Inter (regular weight, optimized for readability)
- **Hierarchy**: Hero name (5xl-7xl), tagline (xl-2xl), section headers (2xl-3xl), body (base-lg)

### Spacing System
Tailwind units: 2, 4, 6, 8, 12, 16, 24 for consistent rhythm

## Layout & Components

### Hero Section (Full viewport)
- **WebGL Background**: Three.js animated neon ring/halo rotating behind portrait
- **Portrait**: Circular crop (400-800px responsive) with vignette effect, textured plane in WebGL scene
- **Content**: Name (huge, bold, uppercase), title, tagline stacked center-aligned
- **CTA**: Download PDF button (neon border, glass background with blur)
- **Fallback**: Static neon glow image for reduced-motion users

### Glassmorphism Panels
- Semi-transparent background with backdrop blur
- 1px border in rgba(0,255,209,0.06)
- 12px border radius
- Hover: Enhanced neon shadow (0 6px 30px rgba(0,255,209,0.12)) + translateY(-6px)

### Projects Grid
- 2-3 column responsive grid (1 col mobile, 2 tablet, 3 desktop)
- Each card: Glass panel, project thumbnail, title, tech badges, short description
- Interactive SVG node graph showing tech stack connections
- Click opens modal overlay with full case study

### Project Modal
- Full-screen overlay with dark backdrop
- Centered panel (max-w-4xl) with close button
- Architecture diagram (SVG) 
- Sections: Description, Responsibilities, Tech Stack (badges), Key Metrics/Outcomes
- Image gallery if multiple project images

### Skills/Tech Badges
- Small pill-shaped badges with neon border
- Icon + label (using simple-icons or feather)
- Subtle glow on hover

### Contact CTA Section
- Full-width panel with stronger neon accents
- Primary action: Contact button with ripple animation
- Secondary: Download PDF portfolio link
- Contact info (email, phone, LinkedIn) with icons

### Header/Navigation
- Fixed top, glass panel background
- Logo/name on left
- Nav links: About, Projects, Contact
- PDF download button on right
- Thin neon bottom border (1px)

### Footer
- Simple centered layout
- Copyright, social links (LinkedIn)
- "Built with React + Three.js" credit

## Motion & Interactions

### Micro-Animations (Framer Motion)
- Page transitions: Fade + slide up (0.3s ease)
- Card hovers: Scale(1.02) + enhanced shadow
- Button hovers: Brightness increase + subtle scale
- Modal: Fade backdrop + scale up content (0.4s spring)
- **All animations respect prefers-reduced-motion** (static fallbacks)

### Hero WebGL Effects
- Subtle rotating neon ring (slow 30s rotation)
- Gentle parallax on mouse move (3-5px offset)
- Lazy-load three.js bundle with loading state

## Images Strategy

### Portrait Image
- **Placement**: Hero section center, within WebGL scene as texture
- **Description**: Professional headshot/portrait with neutral or tech background
- **Formats**: 400px, 800px variants + WebP
- **Treatment**: Circular crop, subtle vignette effect, integrated into 3D scene

### Project Images
- **Placement**: Project cards and modal galleries
- **Description**: Screenshots of The Cue Room dashboard, Dotslash Records player, Embedded Test platform
- **Formats**: WebP with JPEG fallback, responsive srcset
- **Treatment**: 16:9 aspect ratio, subtle border glow on hover

### Background Texture (Optional)
- Subtle noise/grain overlay on body background for depth

## Accessibility Features
- Semantic HTML5 landmarks (header, nav, main, section, footer)
- ARIA labels for all interactive elements
- Keyboard navigation with visible focus states (2px neon outline)
- Alt text for all images (meaningful descriptions)
- Skip-to-content link
- Contrast ratios meet WCAG AA standards (neon text on dark backgrounds with sufficient glow/size)

## Performance Optimizations
- Lazy-load WebGL hero and project images
- Font-display: swap for custom fonts
- Inline critical CSS for above-fold hero
- Responsive images with srcset
- Code splitting for modals and heavy components
- Target Lighthouse score: >90

## Unique Elements
- **Node Graph Visualization**: Interactive SVG showing tech stack relationships (clickable nodes that highlight connections)
- **Neon Glow Effects**: Applied to text, borders, and shadows throughout for cohesive cyberpunk aesthetic
- **Glass Morphism UI**: Consistent semi-transparent panels with blur create depth and premium feel
- **3D Portrait Hero**: Standout WebGL effect that immediately establishes technical credibility

This design balances visual impact with performance, creating a memorable first impression while maintaining professional credibility and accessibility.
# HealthBridge Medical Website - Design Guidelines

## Design Approach

**Selected Approach**: Healthcare-Optimized Material Design  
**Rationale**: Medical websites require trust, clarity, and professionalism. Material Design's structured approach combined with healthcare industry best practices creates credible, accessible experiences. Drawing inspiration from leading medical platforms like Mayo Clinic, Cleveland Clinic, and Apollo Hospitals for professional presentation.

**Core Design Principles**:
- Trust through clarity and professional presentation
- Information hierarchy that guides patient decision-making
- Accessibility and readability as medical information must be universally understandable
- Dual-doctor structure with equal visual weight and clear differentiation

---

## Typography System

**Font Families**:
- **Primary (Headings)**: Inter (Google Fonts) - weights 600, 700
- **Secondary (Body)**: Inter - weights 400, 500
- **Accent (Credentials/Labels)**: Inter - weight 500

**Type Scale**:
- **H1 (Page Titles)**: text-4xl md:text-5xl, font-bold, tracking-tight
- **H2 (Section Headers)**: text-3xl md:text-4xl, font-semibold
- **H3 (Subsections)**: text-2xl md:text-3xl, font-semibold
- **H4 (Card Titles)**: text-xl md:text-2xl, font-semibold
- **Body Large**: text-lg, font-normal, leading-relaxed
- **Body Regular**: text-base, font-normal, leading-relaxed
- **Small/Labels**: text-sm, font-medium
- **Credentials**: text-sm, font-medium, tracking-wide, uppercase

---

## Layout System

**Spacing Primitives**: Tailwind units of 4, 6, 8, 12, 16, 20, 24 for consistent rhythm
- **Section Padding**: py-16 md:py-24 (vertical spacing between major sections)
- **Container Padding**: px-4 md:px-6 lg:px-8
- **Card Padding**: p-6 md:p-8
- **Element Spacing**: space-y-4 for tight groupings, space-y-8 for section separation
- **Grid Gaps**: gap-6 md:gap-8 for card grids

**Container Widths**:
- **Full Width Sections**: w-full with max-w-7xl mx-auto
- **Content Sections**: max-w-6xl mx-auto
- **Text Content**: max-w-3xl for optimal readability
- **Forms**: max-w-2xl

**Grid Patterns**:
- **Doctor Profiles (Homepage)**: grid grid-cols-1 lg:grid-cols-2 gap-8
- **Expertise Cards**: grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6
- **Location Cards**: grid grid-cols-1 md:grid-cols-2 gap-8
- **FAQs**: Single column max-w-3xl for readability

---

## Component Library

### Navigation Header
- **Desktop**: Horizontal navigation with logo left, links center, "Book Appointment" CTA right
- **Structure**: Sticky header with subtle shadow on scroll, height h-20
- **Menu Items**: Home | About Doctors | Expertise | Locations | Resources | Contact
- **CTA Button**: Prominent with icon (calendar/phone)

### Hero Section (Homepage)
- **Layout**: Full-width banner with HealthBridge logo centered top, tagline below
- **Height**: min-h-[600px] md:min-h-[700px]
- **Doctors Display**: Two-column layout below tagline, each with professional photo, name, title, brief credentials, "Learn More" button
- **Background**: Professional medical imagery (hospital/clinic environment) with overlay for text readability

### Doctor Profile Cards
- **Structure**: 
  - Professional headshot (circular, w-48 h-48 md:w-64 h-64)
  - Name (H3) + credentials in smaller text below
  - Specialization list (bullet points or badge-style)
  - Key achievements (2-3 highlighted points)
  - "View Full Profile" or "Book Appointment" button
- **Spacing**: Generous padding (p-8) with shadow-lg and rounded-xl borders

### Expertise Section Cards
- **Layout**: Icon top, title, 2-3 sentence description, "Learn More" link
- **Icons**: Medical-themed from Heroicons (outline style)
- **Hover State**: Subtle lift effect (transform translate-y-[-4px])
- **Size**: min-h-[280px] for consistent card heights

### Location Cards
- **Structure**: 
  - Hospital/clinic name (H4)
  - Address with map pin icon
  - Days and timings with clock icon
  - Contact numbers with phone icon (clickable tel: links)
  - WhatsApp button with green accent
  - "Get Directions" button
- **Layout**: Vertical stack with clear visual separation between info types

### Contact Forms
- **Fields**: Name, Email, Phone, Preferred Doctor (dropdown), Message
- **Input Style**: Border-based with focus states, rounded-lg, p-4
- **Labels**: Above inputs, font-medium text-sm
- **Validation**: Clear error states with red accent
- **Submit Button**: Full-width on mobile, auto-width on desktop
- **Success State**: Green checkmark with confirmation message

### Appointment CTA Sections
- **Placement**: After each major section
- **Layout**: Centered content with H3 heading, supporting text, dual buttons (WhatsApp + Phone)
- **Background**: Subtle background differentiation from main content
- **Spacing**: py-12 md:py-16

### Timeline Component (Educational Background)
- **Structure**: Vertical timeline with dots/lines connecting entries
- **Entry**: Year/period (bold), Institution, Degree/Achievement
- **Spacing**: space-y-6 between entries
- **Visual**: Left-aligned timeline marker with content to the right

### FAQ Accordion
- **Item Structure**: Question (H4) with expand icon, answer text revealed on click
- **Spacing**: Generous padding (p-6) with border-b separator
- **Animation**: Smooth expand/collapse with max-height transition
- **Icons**: Chevron-down that rotates on expand

### Google Maps Embed
- **Size**: h-[400px] w-full, rounded-lg with shadow
- **Placement**: Within location cards or dedicated section
- **Interactive**: Allow zoom/pan

### Footer
- **Layout**: Three-column grid on desktop, stacked on mobile
  - Column 1: HealthBridge logo, tagline, brief description
  - Column 2: Quick links (navigation menu items)
  - Column 3: Contact information for both doctors with icons
- **Bottom Bar**: Copyright, medical registration numbers, social links
- **Spacing**: pt-16 pb-8 with divider above bottom bar

### Buttons
- **Primary (Appointment)**: Solid, rounded-lg, px-8 py-3, text-base font-semibold
- **Secondary (Learn More)**: Outline style, same sizing
- **Icon Buttons**: Include appropriate icons (phone, calendar, arrow-right)
- **WhatsApp**: Green accent with WhatsApp icon
- **Hover/Blur**: Buttons on images use backdrop-blur-sm with semi-transparent background

---

## Images

**Hero Section**: 
- Large banner image showing modern medical facility or professional medical environment (clean, bright, inviting)
- Overlay: Semi-transparent gradient (dark at bottom for text contrast)
- Professional photos of Dr. Soham Ghosh and Dr. Dorothy Dessa in white coats

**Doctor Profile Sections**:
- High-quality headshots (provided images): Soham_1761704958467.png and Dorothy_1761704947773.png
- Circular crop with subtle border/shadow

**Credentials Section**:
- Certificate images: certificate 1_1761704968448.jpg and certificate 2_1761704968448.jpg
- Display in grid or carousel format with zoom capability

**Logo**:
- HealthBridge logo: Final Logo_1761704934862.png
- Placement: Header (h-12 to h-16), Footer (h-16 to h-20)

**Expertise Sections**:
- Medical procedure/equipment imagery (hands performing surgery, fertility clinic equipment)
- Use as subtle background images with overlays in expertise cards

**Locations**:
- Hospital/clinic exterior photos (if available, otherwise use placeholder architectural medical building images)
- Embedded Google Maps for each location

---

## Responsive Behavior

**Breakpoints**:
- Mobile: base (< 768px)
- Tablet: md (768px - 1024px)
- Desktop: lg (1024px+)

**Key Responsive Patterns**:
- Navigation: Hamburger menu on mobile, full horizontal on desktop
- Doctor cards: Stack on mobile, side-by-side on desktop
- Expertise grid: 1 column mobile, 2 columns tablet, 3 columns desktop
- Forms: Full-width inputs on mobile, constrained on desktop
- Hero: Reduce height and font sizes on mobile, stack doctor cards vertically

---

## Accessibility

- **Color Contrast**: All text meets WCAG AA standards (4.5:1 minimum)
- **Focus States**: Visible focus rings on all interactive elements (ring-2 ring-offset-2)
- **Form Labels**: Explicit label-input associations with proper for/id attributes
- **Alt Text**: Descriptive alt text for all images, especially doctor photos
- **Semantic HTML**: Proper heading hierarchy, nav/main/footer landmarks
- **Keyboard Navigation**: All interactions accessible via keyboard
- **ARIA Labels**: For icon-only buttons and complex interactions

---

## SEO Optimization

**Meta Structure**:
- Unique H1 per page
- H2 for major sections, H3 for subsections
- Descriptive page titles: "Dr. [Name] - [Specialty] | HealthBridge Kolkata"
- Meta descriptions highlighting key credentials and location

**Content Strategy**:
- Keywords naturally integrated: "Hand Surgeon Kolkata", "Fertility Specialist Kolkata", "MCh Hand Surgery", "Reproductive Medicine"
- Location-specific content in each section
- Structured data markup for doctors (schema.org/Physician)
- FAQs using schema.org/FAQPage markup

---

## Special Features

**WhatsApp Integration**: Floating WhatsApp button (bottom-right, fixed position) with both doctors' numbers in a quick menu

**Call-to-Action Strategy**: Multiple CTAs throughout journey - Hero, after each major section, in sidebar (on doctor profile pages), in footer

**Trust Signals**: Display medical registration numbers, hospital affiliations, professional society memberships with subtle badge/icon design

**Highlighting Differentiators**: Visual callouts for "First MCh (Hand Surgery) in Eastern India" and "Specialized Reproductive Medicine Expert" using accent borders or background
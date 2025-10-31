# Certificate Carousel Component - Usage Guide

## Overview
The `CertificateCarousel` is a reusable React component for displaying certificate images in a responsive, animated slider with navigation controls.

## Features
- ✅ Smooth slide animations
- ✅ Navigation arrows (Previous/Next)
- ✅ Dot indicators for quick navigation
- ✅ Certificate counter (e.g., "Certificate 1 of 4")
- ✅ Responsive design (mobile-friendly)
- ✅ Keyboard accessibility
- ✅ Theme support (blue/orange)
- ✅ Easy to add new certificates

## Quick Start

### 1. Import the Component
```tsx
import CertificateCarousel from "@/components/CertificateCarousel";
```

### 2. Import Your Certificate Images
```tsx
import cert1 from "@assets/certificate 1.jpg";
import cert2 from "@assets/certificate 2.jpg";
import cert3 from "@assets/certificate 3.jpg";
```

### 3. Create the Certificates Array
```tsx
const certificates = [
  { 
    src: cert1, 
    alt: "ISSH Award Certificate" 
  },
  { 
    src: cert2, 
    alt: "MCh Degree Certificate" 
  },
  { 
    src: cert3, 
    alt: "Testimonial Letter" 
  },
];
```

### 4. Use the Component
```tsx
<CertificateCarousel 
  certificates={certificates} 
  theme="blue" 
/>
```

## Adding New Certificates

### Step 1: Add the Image File
Place your new certificate image in the `attached_assets` folder:
```
attached_assets/
  ├── certificate 1.jpg
  ├── certificate 2.jpg
  ├── certificate 3.jpg
  └── certificate 5.jpg  ← New certificate
```

### Step 2: Import the New Image
In your page component (e.g., `DrSoham.tsx`):
```tsx
import cert5Image from "@assets/certificate 5.jpg";
```

### Step 3: Add to the Array
Simply add the new certificate to the existing array:
```tsx
const certificates = [
  { src: cert1Image, alt: "ISSH Award Certificate" },
  { src: cert2Image, alt: "MCh Degree Certificate" },
  { src: cert3Image, alt: "Testimonial Letter" },
  { src: cert4Image, alt: "George Anderson Medal" },
  { src: cert5Image, alt: "New Certificate Title" }, // ← New certificate
];
```

That's it! The carousel will automatically handle the new certificate.

## Component Props

| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `certificates` | `Certificate[]` | Yes | - | Array of certificate objects |
| `theme` | `"blue" \| "orange"` | No | `"blue"` | Color theme for borders/buttons |
| `showMultiple` | `boolean` | No | `false` | Reserved for future feature |

### Certificate Object Structure
```tsx
interface Certificate {
  src: string;    // Image file path
  alt: string;    // Descriptive alt text for accessibility
}
```

## Theme Options

### Blue Theme (Default)
Use for Dr. Soham's page:
```tsx
<CertificateCarousel certificates={certificates} theme="blue" />
```

### Orange Theme
Use for Dr. Dorothy's page:
```tsx
<CertificateCarousel certificates={certificates} theme="orange" />
```

## Example: Complete Implementation

```tsx
import CertificateCarousel from "@/components/CertificateCarousel";
import cert1 from "@assets/certificate 1.jpg";
import cert2 from "@assets/certificate 2.jpg";
import cert3 from "@assets/certificate 3.jpg";

export default function DoctorProfile() {
  const certificates = [
    { src: cert1, alt: "Medical Degree Certificate" },
    { src: cert2, alt: "Board Certification" },
    { src: cert3, alt: "Fellowship Award" },
  ];

  return (
    <div className="container">
      <h2>Certifications & Awards</h2>
      <div className="max-w-4xl mx-auto">
        <CertificateCarousel 
          certificates={certificates} 
          theme="blue" 
        />
      </div>
    </div>
  );
}
```

## Accessibility Features
- ✅ Proper ARIA labels on navigation buttons
- ✅ Descriptive alt text for all images
- ✅ Keyboard navigation support
- ✅ Screen reader friendly

## Browser Support
Works on all modern browsers:
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## Troubleshooting

### Images Not Loading
- Check that the image file exists in `attached_assets/`
- Verify the import path matches the exact filename
- Ensure the file extension is correct (.jpg, .png, etc.)

### Animation Issues
- The component includes a 500ms transition delay between slides
- This prevents rapid clicking from breaking the animation

### Styling
- The carousel inherits spacing from its parent container
- Use `max-w-4xl mx-auto` or similar classes to control width
- The component is fully responsive by default

## Future Enhancements
Planned features for future versions:
- Multi-slide view (show 2-3 certificates side by side)
- Thumbnail preview strip
- Lightbox/fullscreen view
- Touch swipe gestures for mobile
- Auto-play option

## Questions?
For component modifications or issues, refer to:
- Component file: `client/src/components/CertificateCarousel.tsx`
- Example usage: `client/src/pages/DrSoham.tsx`

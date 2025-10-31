# Certificate Grid Gallery Component - Complete Usage Guide

## Overview
The `CertificateGrid` is a responsive React component that displays certificate images in a flexible grid layout with lightbox functionality. Each image maintains its original aspect ratio using `object-fit: contain`, ensuring certificates are never cropped or distorted.

## Key Features
- ✅ **Responsive Grid Layout** - Adapts automatically to screen size (1 column mobile, 2 tablet, 3 desktop)
- ✅ **Aspect Ratio Preservation** - Uses `object-fit: contain` to maintain original dimensions
- ✅ **Lightbox Modal** - Click any certificate to view full-size with navigation
- ✅ **Hover Effects** - Zoom icon and overlay appear on hover
- ✅ **Keyboard Navigation** - Arrow keys, Escape to close
- ✅ **Theme Support** - Blue or Orange themes matching doctor branding
- ✅ **Accessibility** - Proper ARIA labels and semantic HTML
- ✅ **Easy Expansion** - Add new certificates by updating a simple array

## Quick Start

### 1. Import the Component
```tsx
import CertificateGrid from "@/components/CertificateGrid";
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
    alt: "ISSH Award Certificate",
    title: "ISSH Award Certificate" // Optional
  },
  { 
    src: cert2, 
    alt: "MCh Degree Certificate",
    title: "MCh Hand Surgery Degree" // Optional
  },
];
```

### 4. Use the Component
```tsx
<CertificateGrid 
  certificates={certificates} 
  theme="blue" 
/>
```

## Adding New Certificates (3 Simple Steps)

### Step 1: Add the Image File
Place your new certificate in the `attached_assets` folder:
```
attached_assets/
  ├── certificate 1.jpg
  ├── certificate 2.jpg
  └── certificate 5.jpg  ← New certificate
```

### Step 2: Import the Image
In your page component (e.g., `DrSoham.tsx` or `DrDorothy.tsx`):
```tsx
import cert5Image from "@assets/certificate 5.jpg";
```

### Step 3: Add to the Array
Simply add the new certificate object to the existing array:
```tsx
const certificates = [
  { 
    src: cert1Image, 
    alt: "ISSH Award Certificate",
    title: "ISSH Award Certificate"
  },
  { 
    src: cert2Image, 
    alt: "MCh Degree Certificate",
    title: "MCh Hand Surgery Degree"
  },
  { 
    src: cert5Image, 
    alt: "New Certificate Description",
    title: "New Certificate Title" // ← New certificate
  },
];
```

**That's it!** The grid will automatically adjust to display the new certificate.

## Component Props

| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `certificates` | `Certificate[]` | Yes | - | Array of certificate objects |
| `theme` | `"blue" \| "orange"` | No | `"blue"` | Color theme for styling |

### Certificate Object Structure
```tsx
interface Certificate {
  src: string;     // Image file path (required)
  alt: string;     // Alt text for accessibility (required)
  title?: string;  // Optional title shown below certificate
}
```

## Theme Options

### Blue Theme
Use for Dr. Soham's page (orthopaedic/hand surgery):
```tsx
<CertificateGrid certificates={certificates} theme="blue" />
```
- Border color: Blue (`border-soham/20`)
- Hover overlay: Blue tint (`bg-soham/5`)

### Orange Theme
Use for Dr. Dorothy's page (reproductive medicine):
```tsx
<CertificateGrid certificates={certificates} theme="orange" />
```
- Border color: Orange (`border-dorothy/20`)
- Hover overlay: Orange tint (`bg-dorothy/5`)

## Responsive Grid Layout

The grid automatically adapts to screen size:

| Screen Size | Columns | Breakpoint |
|-------------|---------|------------|
| Mobile | 1 | < 640px |
| Tablet | 2 | ≥ 640px |
| Desktop | 3 | ≥ 1024px |

CSS Grid classes used: `grid-cols-1 sm:grid-cols-2 lg:grid-cols-3`

## Image Aspect Ratio Handling

Each certificate is displayed in a container with:
- **Container aspect ratio**: 4:3 (`aspect-[4/3]`)
- **Image fit**: `object-fit: contain` with padding
- **Background**: White to show certificates clearly

This ensures:
- ✅ No cropping or distortion
- ✅ Certificates remain readable
- ✅ Different image sizes display harmoniously
- ✅ Portrait and landscape orientations supported

## Lightbox Features

### Opening the Lightbox
- Click any certificate card
- Certificate opens in full-screen modal with dark overlay

### Navigation Controls
- **Close**: Click X button (top right) or click outside image or press Escape
- **Next**: Click right arrow or press Right Arrow key
- **Previous**: Click left arrow or press Left Arrow key

### Lightbox Display
- Image shown at maximum size while maintaining aspect ratio
- Certificate title displayed below image
- Counter shows "X of Y" position
- Dark overlay (90% black) for contrast

## Complete Implementation Examples

### Example 1: Dr. Soham's Page (Blue Theme)
```tsx
import CertificateGrid from "@/components/CertificateGrid";
import cert1 from "@assets/certificate 1.jpg";
import cert2 from "@assets/certificate 2.jpg";
import cert3 from "@assets/certificate 3.jpg";
import cert4 from "@assets/certificate 4.jpg";

export default function DrSoham() {
  const certificates = [
    { 
      src: cert1, 
      alt: "ISSH Award Certificate",
      title: "ISSH Award Certificate"
    },
    { 
      src: cert2, 
      alt: "MCh Degree Certificate",
      title: "MCh Hand Surgery Degree"
    },
    { 
      src: cert3, 
      alt: "CMC Vellore Testimonial",
      title: "CMC Vellore Testimonial (2024)"
    },
    { 
      src: cert4, 
      alt: "Dr. George Anderson Medal",
      title: "Dr. George Anderson Medal (2022)"
    },
  ];

  return (
    <div className="mt-12 pt-12 border-t border-soham/10">
      <h3 className="text-2xl font-semibold mb-6">
        Certifications & Awards
      </h3>
      <CertificateGrid certificates={certificates} theme="blue" />
    </div>
  );
}
```

### Example 2: Dr. Dorothy's Page (Orange Theme)
```tsx
import CertificateGrid from "@/components/CertificateGrid";
import cert1 from "@assets/dorothy-cert-1.png";
import cert2 from "@assets/dorothy-cert-2.png";

export default function DrDorothy() {
  const certificates = [
    { 
      src: cert1, 
      alt: "Letter of Recommendation - Milann",
      title: "Letter of Recommendation - Milann"
    },
    { 
      src: cert2, 
      alt: "FNB Certificate",
      title: "FNB Reproductive Medicine Certificate"
    },
  ];

  return (
    <div className="mt-12 pt-12 border-t border-dorothy/10">
      <h3 className="text-2xl font-semibold mb-6">
        Certifications & Awards
      </h3>
      <CertificateGrid certificates={certificates} theme="orange" />
    </div>
  );
}
```

## Hover Effects

When hovering over a certificate card:
1. Border color becomes more prominent (opacity increases from 20% to 40%)
2. Shadow appears (`hover:shadow-lg`)
3. Overlay with zoom icon fades in
4. "Click to enlarge" text appears
5. Cursor changes to pointer

CSS transitions: `duration-300` for smooth animations

## Accessibility Features

### Keyboard Navigation
- **Escape**: Close lightbox
- **Arrow Right**: Next certificate (in lightbox)
- **Arrow Left**: Previous certificate (in lightbox)

### Screen Reader Support
- Proper alt text on all images
- ARIA labels on navigation buttons
- Role and aria-modal on lightbox dialog
- Semantic HTML structure

### Focus Management
- Lightbox receives focus when opened
- Body scroll disabled when lightbox is open
- Focus restored when lightbox closes

## Browser Support
Works on all modern browsers:
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Technical Details

### Grid Container
```css
grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6
```

### Certificate Card
```css
border-2
rounded-lg
transition-all duration-300
cursor-pointer
hover:shadow-lg
```

### Image Container
```css
aspect-[4/3]      /* 4:3 aspect ratio container */
bg-white          /* White background for certificates */
object-contain    /* Preserve aspect ratio, no cropping */
p-2               /* Padding around image */
```

### Lightbox
```css
fixed inset-0     /* Full screen */
z-50              /* Above all content */
bg-black/90       /* 90% opacity black background */
```

## Troubleshooting

### Images Not Loading
**Problem**: Images don't appear in the grid
**Solution**: 
- Check file path in `attached_assets/`
- Verify import statement matches exact filename
- Check file extension (.jpg, .png, etc.)

### Images Look Distorted
**Problem**: Certificates appear stretched or cropped
**Solution**:
- Component uses `object-fit: contain` by default
- Check that you haven't overridden this CSS property
- Ensure container has `aspect-[4/3]` class

### Lightbox Not Opening
**Problem**: Clicking certificate doesn't open lightbox
**Solution**:
- Check browser console for JavaScript errors
- Verify component is imported correctly
- Ensure certificates array is populated

### Theme Colors Not Showing
**Problem**: Border/overlay colors are wrong
**Solution**:
- Verify `theme` prop is set to "blue" or "orange"
- Check `index.css` has custom color variables defined:
  - `--soham` for blue theme
  - `--dorothy` for orange theme

## Performance Tips

1. **Image Optimization**: Use compressed JPG/PNG files for faster loading
2. **Lazy Loading**: Component uses `loading="lazy"` on images
3. **Aspect Ratio**: Container uses CSS aspect ratio to prevent layout shift

## Future Enhancements

Planned features for future versions:
- Touch/swipe gestures for mobile lightbox navigation
- Image zoom within lightbox
- Download certificate button
- Share certificate functionality
- Print-friendly view

## Questions or Issues?

For component modifications or troubleshooting:
- **Component file**: `client/src/components/CertificateGrid.tsx`
- **Example usage**: 
  - `client/src/pages/DrSoham.tsx` (Blue theme, 4 certificates)
  - `client/src/pages/DrDorothy.tsx` (Orange theme, 2 certificates)

## Comparison: Grid vs Carousel

| Feature | Grid Gallery | Carousel |
|---------|-------------|----------|
| View multiple at once | ✅ Yes | ❌ No |
| Lightbox | ✅ Yes | ❌ No |
| Navigation arrows | Lightbox only | Always visible |
| Best for | 3+ certificates | 4+ certificates |
| Space efficient | More space | Less space |
| User preference | Browse all quickly | Focus on one |

**Use CertificateGrid when**: You want users to see all certificates at a glance and compare them.

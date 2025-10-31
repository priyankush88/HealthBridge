import { useState } from "react";
import { X, ZoomIn } from "lucide-react";
import { Button } from "@/components/ui/button";

/**
 * CertificateGrid Component
 * 
 * A responsive grid gallery for displaying certificate images with lightbox functionality.
 * Images maintain their aspect ratio and can be clicked to view in full size.
 * 
 * USAGE:
 * 1. Import the component: import CertificateGrid from "@/components/CertificateGrid";
 * 2. Import your certificate images: import cert1 from "@assets/certificate 1.jpg";
 * 3. Create an array of certificate objects
 * 4. Pass the array to the component: <CertificateGrid certificates={certificatesArray} />
 * 
 * ADDING NEW CERTIFICATES:
 * 1. Add the new certificate image to the attached_assets folder
 * 2. Import it: import cert5 from "@assets/certificate 5.jpg";
 * 3. Add to the certificates array:
 *    const certificates = [
 *      { src: cert1, alt: "Description 1", title: "Certificate Title 1" },
 *      { src: cert5, alt: "Description 5", title: "Certificate Title 5" }, // New
 *    ];
 */

interface Certificate {
  src: string;
  alt: string;
  title?: string;
}

interface CertificateGridProps {
  certificates: Certificate[];
  theme?: "blue" | "orange";
}

export default function CertificateGrid({
  certificates,
  theme = "blue",
}: CertificateGridProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const themeClasses = {
    blue: {
      border: "border-soham/20 hover:border-soham/40",
      overlay: "bg-soham/5",
      button: "bg-soham text-soham-foreground hover:bg-soham/90",
    },
    orange: {
      border: "border-dorothy/20 hover:border-dorothy/40",
      overlay: "bg-dorothy/5",
      button: "bg-dorothy text-dorothy-foreground hover:bg-dorothy/90",
    },
  };

  const openLightbox = (index: number) => {
    setSelectedIndex(index);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setSelectedIndex(null);
    document.body.style.overflow = 'unset';
  };

  const goToNext = () => {
    if (selectedIndex !== null) {
      setSelectedIndex((selectedIndex + 1) % certificates.length);
    }
  };

  const goToPrevious = () => {
    if (selectedIndex !== null) {
      setSelectedIndex((selectedIndex - 1 + certificates.length) % certificates.length);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') goToNext();
    if (e.key === 'ArrowLeft') goToPrevious();
  };

  return (
    <>
      {/* Grid Gallery */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {certificates.map((cert, index) => (
          <div
            key={index}
            className={`group relative overflow-hidden rounded-lg border-2 transition-all duration-300 cursor-pointer hover:shadow-lg ${themeClasses[theme].border}`}
            onClick={() => openLightbox(index)}
            data-testid={`certificate-card-${index}`}
          >
            {/* Certificate Image */}
            <div className="relative aspect-[4/3] bg-white">
              <img
                src={cert.src}
                alt={cert.alt}
                className="w-full h-full object-contain p-2"
                loading="lazy"
              />
              
              {/* Hover Overlay */}
              <div className={`absolute inset-0 ${themeClasses[theme].overlay} opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center`}>
                <div className="flex flex-col items-center gap-2 text-foreground">
                  <ZoomIn className="h-8 w-8" />
                  <span className="text-sm font-medium">Click to enlarge</span>
                </div>
              </div>
            </div>

            {/* Certificate Title */}
            {cert.title && (
              <div className="p-3 bg-card border-t">
                <p className="text-sm font-medium text-foreground line-clamp-2">
                  {cert.title}
                </p>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Lightbox Modal */}
      {selectedIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/90 overflow-y-auto overflow-x-hidden"
          onClick={closeLightbox}
          onKeyDown={handleKeyDown}
          tabIndex={0}
          role="dialog"
          aria-modal="true"
          data-testid="lightbox-modal"
        >
          {/* Close Button */}
          <Button
            variant="ghost"
            size="icon"
            onClick={closeLightbox}
            className="fixed top-4 right-4 text-white hover:bg-white/20 rounded-full z-10"
            data-testid="button-lightbox-close"
            aria-label="Close lightbox"
          >
            <X className="h-6 w-6" />
          </Button>

          {/* Previous Button */}
          {certificates.length > 1 && (
            <Button
              variant="ghost"
              size="icon"
              onClick={(e) => {
                e.stopPropagation();
                goToPrevious();
              }}
              className="fixed left-4 top-1/2 -translate-y-1/2 text-white hover:bg-white/20 rounded-full z-10"
              data-testid="button-lightbox-prev"
              aria-label="Previous certificate"
            >
              <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </Button>
          )}

          {/* Next Button */}
          {certificates.length > 1 && (
            <Button
              variant="ghost"
              size="icon"
              onClick={(e) => {
                e.stopPropagation();
                goToNext();
              }}
              className="fixed right-4 top-1/2 -translate-y-1/2 text-white hover:bg-white/20 rounded-full z-10"
              data-testid="button-lightbox-next"
              aria-label="Next certificate"
            >
              <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Button>
          )}

          {/* Enlarged Image - Centered and Scrollable */}
          <div className="min-h-screen flex items-center justify-center p-4 py-20">
            <div
              className="max-w-6xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={certificates[selectedIndex].src}
                alt={certificates[selectedIndex].alt}
                className="w-full h-auto object-contain"
                data-testid={`lightbox-image-${selectedIndex}`}
              />
              
              {/* Image Info */}
              <div className="mt-4 text-center pb-8">
                <p className="text-white text-sm">
                  {certificates[selectedIndex].title || certificates[selectedIndex].alt}
                </p>
                <p className="text-white/60 text-xs mt-1">
                  {selectedIndex + 1} of {certificates.length}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

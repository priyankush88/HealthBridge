import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";

/**
 * CertificateCarousel Component
 * 
 * A responsive image carousel for displaying certificates with smooth animations.
 * 
 * USAGE:
 * 1. Import the component: import CertificateCarousel from "@/components/CertificateCarousel";
 * 2. Prepare your certificate images in the attached_assets folder
 * 3. Import the images: import cert1 from "@assets/certificate 1.jpg";
 * 4. Create an array of certificate objects with src and alt text
 * 5. Pass the array to the component: <CertificateCarousel certificates={certificatesArray} />
 * 
 * ADDING NEW CERTIFICATES:
 * 1. Add the new certificate image to the attached_assets folder
 * 2. Import it in your page component: import cert5 from "@assets/certificate 5.jpg";
 * 3. Add it to the certificates array:
 *    const certificates = [
 *      { src: cert1, alt: "Description 1" },
 *      { src: cert2, alt: "Description 2" },
 *      { src: cert5, alt: "Description 5" }, // New certificate
 *    ];
 * 
 * PROPS:
 * - certificates: Array of { src: string, alt: string } objects
 * - theme?: "blue" | "orange" (optional, defaults to "blue" for border color)
 * - showMultiple?: boolean (optional, shows multiple slides on larger screens)
 */

interface Certificate {
  src: string;
  alt: string;
}

interface CertificateCarouselProps {
  certificates: Certificate[];
  theme?: "blue" | "orange";
  showMultiple?: boolean;
}

export default function CertificateCarousel({
  certificates,
  theme = "blue",
  showMultiple = false,
}: CertificateCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const themeClasses = {
    blue: "border-soham/20 bg-soham/5",
    orange: "border-dorothy/20 bg-dorothy/5",
  };

  const buttonTheme = {
    blue: "bg-soham/10 hover:bg-soham/20 text-soham",
    orange: "bg-dorothy/10 hover:bg-dorothy/20 text-dorothy",
  };

  const goToNext = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentIndex((prev) => (prev + 1) % certificates.length);
    setTimeout(() => setIsTransitioning(false), 500);
  };

  const goToPrevious = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentIndex((prev) => (prev - 1 + certificates.length) % certificates.length);
    setTimeout(() => setIsTransitioning(false), 500);
  };

  const goToSlide = (index: number) => {
    if (isTransitioning || index === currentIndex) return;
    setIsTransitioning(true);
    setCurrentIndex(index);
    setTimeout(() => setIsTransitioning(false), 500);
  };

  return (
    <div className="relative w-full">
      {/* Main Carousel Display */}
      <div className="relative overflow-hidden rounded-lg">
        <div
          className="flex transition-transform duration-500 ease-in-out"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {certificates.map((cert, index) => (
            <div
              key={index}
              className="min-w-full flex-shrink-0 px-2"
              data-testid={`slide-certificate-${index}`}
            >
              <div className={`rounded-lg border-2 overflow-hidden ${themeClasses[theme]}`}>
                <img
                  src={cert.src}
                  alt={cert.alt}
                  className="w-full h-auto object-contain"
                  loading="lazy"
                />
              </div>
            </div>
          ))}
        </div>

        {/* Navigation Arrows */}
        {certificates.length > 1 && (
          <>
            <Button
              variant="ghost"
              size="icon"
              onClick={goToPrevious}
              disabled={isTransitioning}
              className={`absolute left-2 top-1/2 -translate-y-1/2 rounded-full ${buttonTheme[theme]} shadow-lg`}
              data-testid="button-carousel-prev"
              aria-label="Previous certificate"
            >
              <ChevronLeft className="h-6 w-6" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={goToNext}
              disabled={isTransitioning}
              className={`absolute right-2 top-1/2 -translate-y-1/2 rounded-full ${buttonTheme[theme]} shadow-lg`}
              data-testid="button-carousel-next"
              aria-label="Next certificate"
            >
              <ChevronRight className="h-6 w-6" />
            </Button>
          </>
        )}
      </div>

      {/* Dot Indicators */}
      {certificates.length > 1 && (
        <div className="flex justify-center gap-2 mt-6">
          {certificates.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              disabled={isTransitioning}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === currentIndex
                  ? theme === "blue"
                    ? "w-8 bg-soham"
                    : "w-8 bg-dorothy"
                  : "w-2 bg-muted-foreground/30 hover:bg-muted-foreground/50"
              }`}
              data-testid={`button-carousel-dot-${index}`}
              aria-label={`Go to certificate ${index + 1}`}
            />
          ))}
        </div>
      )}

      {/* Certificate Counter */}
      <div className="text-center mt-4">
        <p className="text-sm text-muted-foreground">
          Certificate {currentIndex + 1} of {certificates.length}
        </p>
      </div>
    </div>
  );
}

import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import logoUrl from "@assets/Final Logo_1761704934862.png";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [location] = useLocation();

  const navItems = [
    { path: "/", label: "Home" },
    { path: "/dr-soham", label: "Dr. Soham" },
    { path: "/dr-dorothy", label: "Dr. Dorothy" },
    { path: "/expertise", label: "Expertise" },
    { path: "/locations", label: "Locations" },
    { path: "/resources", label: "Patient Corner" },
    { path: "/contact", label: "Contact" },
  ];

  const isActive = (path: string) => location === path;

  return (
    <header className="sticky top-0 z-50 w-full bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80 border-b">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <Link href="/">
            <div className="flex items-center gap-3 hover-elevate rounded-md px-2 py-1 -ml-2 cursor-pointer" data-testid="link-home">
              <img src={logoUrl} alt="HealthBridge Logo" className="h-12 w-12 md:h-14 md:w-14" />
              <div className="hidden sm:block">
                <h1 className="text-xl font-bold text-foreground">HealthBridge</h1>
                <p className="text-xs text-muted-foreground">Expert Medical Care</p>
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <Link key={item.path} href={item.path}>
                <div
                  className={`px-4 py-2 text-sm font-medium rounded-md transition-colors hover-elevate cursor-pointer ${
                    isActive(item.path)
                      ? "text-foreground bg-accent"
                      : "text-muted-foreground"
                  }`}
                  data-testid={`link-${item.label.toLowerCase().replace(" ", "-")}`}
                >
                  {item.label}
                </div>
              </Link>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden lg:block">
            <Link href="/contact">
              <Button data-testid="button-book-appointment" className="gap-2">
                <Phone className="h-4 w-4" />
                Book Appointment
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            data-testid="button-mobile-menu"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="lg:hidden py-4 space-y-2 border-t">
            {navItems.map((item) => (
              <Link key={item.path} href={item.path}>
                <div
                  className={`block px-4 py-2 text-sm font-medium rounded-md hover-elevate cursor-pointer ${
                    isActive(item.path)
                      ? "text-foreground bg-accent"
                      : "text-muted-foreground"
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                  data-testid={`link-mobile-${item.label.toLowerCase().replace(" ", "-")}`}
                >
                  {item.label}
                </div>
              </Link>
            ))}
            <Link href="/contact">
              <div className="pt-2">
                <Button className="w-full gap-2" data-testid="button-mobile-book-appointment">
                  <Phone className="h-4 w-4" />
                  Book Appointment
                </Button>
              </div>
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}

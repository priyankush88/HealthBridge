import { Link } from "wouter";
import { Phone, Mail, MapPin } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";
import logoUrl from "@assets/Final Logo_1761704934862.png";
import driviLogo from "@assets/logofinal_1761806866766.png";

export default function Footer() {
  const navLinks = [
    { path: "/", label: "Home" },
    { path: "/dr-soham", label: "Dr. Soham" },
    { path: "/dr-dorothy", label: "Dr. Dorothy" },
    { path: "/expertise", label: "Expertise" },
    { path: "/locations", label: "Locations" },
    { path: "/resources", label: "Patient Corner" },
    { path: "/contact", label: "Contact" },
  ];

  return (
    <footer className="bg-card border-t">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 mb-12">
          {/* About Section */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img src={logoUrl} alt="HealthBridge Logo" className="h-16 w-16" />
              <div>
                <h3 className="text-xl font-bold text-foreground">HealthBridge</h3>
                <p className="text-sm text-muted-foreground">Expert Medical Care</p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Restoring Mobility. Nurturing Life. Expert Care for Every Journey.
            </p>
            <p className="text-sm text-muted-foreground mt-4 leading-relaxed">
              Specialists in Hand & Microsurgery & Reproductive Medicine, based in Kolkata.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-base font-semibold text-foreground mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.path}>
                  <Link href={link.path}>
                    <div className="text-sm text-muted-foreground hover:text-foreground transition-colors hover-elevate inline-block px-2 py-1 -ml-2 rounded-md cursor-pointer" data-testid={`link-footer-${link.label.toLowerCase().replace(" ", "-")}`}>
                      {link.label}
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h4 className="text-base font-semibold text-foreground mb-4">Contact Us</h4>
            <div className="space-y-4">
              <div>
                <h5 className="text-sm font-medium text-foreground mb-2">Dr. Soham Ghosh</h5>
                <div className="space-y-2">
                  <a href="tel:+919051067971" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors hover-elevate px-2 py-1 -ml-2 rounded-md" data-testid="link-phone-soham">
                    <Phone className="h-4 w-4" />
                    +91 90510 67971
                  </a>
                  <a href="https://wa.me/919051067971" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors hover-elevate px-2 py-1 -ml-2 rounded-md" data-testid="link-whatsapp-soham">
                    <SiWhatsapp className="h-4 w-4" />
                    WhatsApp
                  </a>
                  <a href="mailto:hands.sohamghosh@gmail.com" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors hover-elevate px-2 py-1 -ml-2 rounded-md" data-testid="link-email-soham">
                    <Mail className="h-4 w-4" />
                    hands.sohamghosh@gmail.com
                  </a>
                </div>
              </div>
              <div>
                <h5 className="text-sm font-medium text-foreground mb-2">Dr. Dorothy Dessa</h5>
                <div className="space-y-2">
                  <a href="tel:+919051067954" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors hover-elevate px-2 py-1 -ml-2 rounded-md" data-testid="link-phone-dorothy">
                    <Phone className="h-4 w-4" />
                    +91 90510 67954
                  </a>
                  <a href="https://wa.me/919051067954" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors hover-elevate px-2 py-1 -ml-2 rounded-md" data-testid="link-whatsapp-dorothy">
                    <SiWhatsapp className="h-4 w-4" />
                    WhatsApp
                  </a>
                  <a href="mailto:drdorothydessa@gmail.com" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors hover-elevate px-2 py-1 -ml-2 rounded-md" data-testid="link-email-dorothy">
                    <Mail className="h-4 w-4" />
                    drdorothydessa@gmail.com
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground text-center md:text-left flex items-center gap-2">
              <img 
                src={driviLogo} 
                alt="DriviAI Logo" 
                className="h-5 w-5 rotate-animation" 
              />
              © {new Date().getFullYear()} DriviAI. All rights reserved.
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-4 text-xs text-muted-foreground">
              <span>Dr. Soham Ghosh - WBMC Reg: 63652</span>
              <span className="hidden sm:inline">|</span>
              <span>Dr. Dorothy Dessa - WBMC Reg: 63650</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

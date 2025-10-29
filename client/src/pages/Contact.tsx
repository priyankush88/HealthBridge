import { Card } from "@/components/ui/card";
import ContactForm from "@/components/ContactForm";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";
import { Button } from "@/components/ui/button";

export default function Contact() {
  return (
    <div className="min-h-screen py-16">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-6xl">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4" data-testid="text-contact-title">
            Contact Us
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Get in touch to book an appointment or ask any questions about our services
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Contact Form */}
          <div>
            <h2 className="text-2xl font-semibold text-foreground mb-6">
              Send Us a Message
            </h2>
            <Card className="p-6 md:p-8">
              <ContactForm />
            </Card>
          </div>

          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-semibold text-foreground mb-6">
                Get in Touch
              </h2>
              
              {/* Dr. Soham Contact */}
              <Card className="p-6 mb-6">
                <h3 className="text-xl font-semibold text-foreground mb-4">
                  Dr. Soham Ghosh
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Orthopaedic & Hand Surgeon
                </p>
                
                <div className="space-y-3">
                  <a href="tel:+919051067971" className="flex items-center gap-3 text-sm text-muted-foreground hover:text-foreground transition-colors hover-elevate px-2 py-2 -ml-2 rounded-md" data-testid="link-contact-phone-soham">
                    <Phone className="h-5 w-5 text-primary" />
                    +91 90510 67971
                  </a>
                  
                  <a href="mailto:hands.sohamghosh@gmail.com" className="flex items-center gap-3 text-sm text-muted-foreground hover:text-foreground transition-colors hover-elevate px-2 py-2 -ml-2 rounded-md" data-testid="link-contact-email-soham">
                    <Mail className="h-5 w-5 text-primary" />
                    hands.sohamghosh@gmail.com
                  </a>
                  
                  <div className="pt-2">
                    <a href="https://wa.me/919051067971" target="_blank" rel="noopener noreferrer">
                      <Button className="w-full gap-2 bg-[#25D366] hover:bg-[#20BA5A]" data-testid="button-contact-whatsapp-soham">
                        <SiWhatsapp className="h-4 w-4" />
                        Message on WhatsApp
                      </Button>
                    </a>
                  </div>
                </div>
              </Card>

              {/* Dr. Dorothy Contact */}
              <Card className="p-6">
                <h3 className="text-xl font-semibold text-foreground mb-4">
                  Dr. Dorothy Dessa
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Reproductive Medicine Specialist
                </p>
                
                <div className="space-y-3">
                  <a href="tel:+919051067954" className="flex items-center gap-3 text-sm text-muted-foreground hover:text-foreground transition-colors hover-elevate px-2 py-2 -ml-2 rounded-md" data-testid="link-contact-phone-dorothy">
                    <Phone className="h-5 w-5 text-primary" />
                    +91 90510 67954
                  </a>
                  
                  <a href="mailto:drdorothydessa@gmail.com" className="flex items-center gap-3 text-sm text-muted-foreground hover:text-foreground transition-colors hover-elevate px-2 py-2 -ml-2 rounded-md" data-testid="link-contact-email-dorothy">
                    <Mail className="h-5 w-5 text-primary" />
                    drdorothydessa@gmail.com
                  </a>
                  
                  <div className="pt-2">
                    <a href="https://wa.me/919051067954" target="_blank" rel="noopener noreferrer">
                      <Button className="w-full gap-2 bg-[#25D366] hover:bg-[#20BA5A]" data-testid="button-contact-whatsapp-dorothy">
                        <SiWhatsapp className="h-4 w-4" />
                        Message on WhatsApp
                      </Button>
                    </a>
                  </div>
                </div>
              </Card>
            </div>

            {/* Clinic Hours */}
            <Card className="p-6">
              <div className="flex gap-3 mb-4">
                <Clock className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    Consulting Hours
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Please visit our Locations page for detailed timing at each clinic. Prior appointments are recommended for all locations.
                  </p>
                </div>
              </div>
            </Card>

            {/* Location Info */}
            <Card className="p-6">
              <div className="flex gap-3">
                <MapPin className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    Our Locations
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                    We have multiple consulting locations across Kolkata including Apollo Hospital, Manipal Hospital, Institute of Neuroscience, and more.
                  </p>
                  <a href="/locations" className="text-sm text-primary hover:underline">
                    View All Locations →
                  </a>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* Emergency Notice */}
        <Card className="p-8 bg-primary/5 border-primary/20 text-center">
          <h3 className="text-xl font-semibold text-foreground mb-3">
            For Medical Emergencies
          </h3>
          <p className="text-sm text-muted-foreground">
            Please call the respective hospital emergency numbers or visit the nearest emergency department. For urgent consultations, contact the doctors directly via phone.
          </p>
        </Card>
      </div>
    </div>
  );
}

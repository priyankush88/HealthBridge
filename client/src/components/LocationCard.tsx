import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, Clock, Phone, Navigation } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";

interface LocationCardProps {
  name: string;
  address: string;
  timing: string;
  contact?: string;
  whatsapp?: string;
  mapUrl?: string;
}

export default function LocationCard({
  name,
  address,
  timing,
  contact,
  whatsapp,
  mapUrl,
}: LocationCardProps) {
  return (
    <Card className="p-6 md:p-8 space-y-6">
      <div className="space-y-4">
        <h3 className="text-xl md:text-2xl font-semibold text-foreground" data-testid={`text-location-${name.toLowerCase().replace(/\s+/g, "-")}`}>
          {name}
        </h3>

        <div className="space-y-3">
          <div className="flex gap-3">
            <MapPin className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
            <p className="text-sm text-muted-foreground">{address}</p>
          </div>

          <div className="flex gap-3">
            <Clock className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
            <p className="text-sm text-muted-foreground">{timing}</p>
          </div>

          {contact && (
            <div className="flex gap-3">
              <Phone className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
              <a
                href={`tel:${contact}`}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors hover-elevate px-2 py-1 -ml-2 rounded-md"
                data-testid={`link-phone-${name.toLowerCase().replace(/\s+/g, "-")}`}
              >
                {contact}
              </a>
            </div>
          )}
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        {mapUrl && (
          <a
            href={mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1"
          >
            <Button variant="outline" className="w-full gap-2" data-testid={`button-directions-${name.toLowerCase().replace(/\s+/g, "-")}`}>
              <Navigation className="h-4 w-4" />
              Get Directions
            </Button>
          </a>
        )}
        {whatsapp && (
          <a
            href={`https://wa.me/${whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1"
          >
            <Button className="w-full gap-2 bg-[#25D366] hover:bg-[#20BA5A] text-white" data-testid={`button-whatsapp-${name.toLowerCase().replace(/\s+/g, "-")}`}>
              <SiWhatsapp className="h-4 w-4" />
              WhatsApp
            </Button>
          </a>
        )}
      </div>
    </Card>
  );
}

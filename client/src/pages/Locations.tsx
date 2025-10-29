import LocationCard from "@/components/LocationCard";
import { Card } from "@/components/ui/card";
import { MapPin } from "lucide-react";

export default function Locations() {
  return (
    <div className="min-h-screen py-16">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-6xl">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4" data-testid="text-locations-title">
            Consulting Locations
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Multiple convenient locations across Kolkata for easy accessibility
          </p>
        </div>

        {/* Dr. Soham Ghosh Locations */}
        <section className="mb-16">
          <div className="mb-8">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
              Dr. Soham Ghosh
            </h2>
            <p className="text-lg text-muted-foreground">
              Orthopaedic & Hand Surgeon
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <LocationCard
              name="Institute of Neuroscience, Kolkata"
              address="6B AJC Bose Road, Beck Bagan, Kolkata-17"
              timing="Monday, Tuesday, Thursday: 10:00 AM - 2:00 PM"
              contact="+91 90510 67971"
              whatsapp="919051067971"
              mapUrl="https://maps.google.com/?q=Institute+of+Neuroscience+Kolkata+6B+AJC+Bose+Road"
            />
            
            <LocationCard
              name="Apollo Multi-speciality Hospital, Kolkata"
              address="58, Canal Circular Road, Kadapara, Kolkata-54"
              timing="Tuesday, Thursday, Saturday: 3:00 PM - 5:00 PM"
              contact="+91 90510 67971"
              whatsapp="919051067971"
              mapUrl="https://maps.google.com/?q=Apollo+Hospital+Canal+Circular+Road+Kolkata"
            />
            
            <LocationCard
              name="Manipal Hospital - Dhakuria"
              address="CIT Scheme, Gariahat Dhakuria, Kolkata-29"
              timing="Monday, Friday: 4:00 PM - 6:00 PM"
              contact="+91 90510 67971"
              whatsapp="919051067971"
              mapUrl="https://maps.google.com/?q=Manipal+Hospital+Dhakuria+Kolkata"
            />
            
            <LocationCard
              name="Sonoscan Healthcare"
              address="44, CIT Road, Ladies Park, Kolkata-14"
              timing="Tuesday: 6:30 PM - 8:00 PM"
              contact="919775996262"
              whatsapp="919051067971"
              mapUrl="https://maps.google.com/?q=Sonoscan+Healthcare+CIT+Road+Kolkata"
            />
            
            <LocationCard
              name="Baksi Orthopaedic Trauma Centre"
              address="95, Hem Chandra Naskar Road, Beleghata, Kolkata-10"
              timing="Wednesday, Saturday (Prior Appointment Required)"
              contact="919748265788"
              whatsapp="919051067971"
              mapUrl="https://maps.google.com/?q=Baksi+Orthopaedic+Trauma+Centre+Kolkata"
            />
          </div>
        </section>

        {/* Dr. Dorothy Dessa Locations */}
        <section>
          <div className="mb-8">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
              Dr. Dorothy Dessa
            </h2>
            <p className="text-lg text-muted-foreground">
              Reproductive Medicine Specialist
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <LocationCard
              name="Ankur Fertility Clinic"
              address="23A/661A New Block O, Kolkata-53"
              timing="Monday - Saturday: 9:00 AM - 5:00 PM"
              contact="919051371257"
              whatsapp="919051067954"
              mapUrl="https://maps.google.com/?q=Ankur+Fertility+Clinic+New+Block+O+Kolkata"
            />
          </div>
        </section>

        {/* Important Information */}
        <Card className="mt-16 p-8 bg-primary/5 border-primary/20">
          <div className="flex gap-4">
            <MapPin className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
            <div className="space-y-2">
              <h3 className="text-xl font-semibold text-foreground">
                Important Information
              </h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Please call ahead to confirm appointment availability</li>
                <li>• Prior appointments are required for some locations</li>
                <li>• Timing may vary during public holidays</li>
                <li>• WhatsApp booking available for quick confirmations</li>
                <li>• Emergency consultations may be arranged by prior contact</li>
              </ul>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

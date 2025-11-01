import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Stethoscope, Calendar } from "lucide-react";

interface DoctorCardProps {
  name: string;
  title: string;
  imageUrl: string;
  specializations: string[];
  highlight: string;
  profileLink: string;
}

export default function DoctorCard({
  name,
  title,
  imageUrl,
  specializations,
  highlight,
  profileLink,
}: DoctorCardProps) {
  // Determine color based on doctor's specialty
  const isSoham = name.includes("Soham");
  const iconBgColor = isSoham ? "bg-soham" : "bg-dorothy";
  const iconTextColor = isSoham ? "text-soham-foreground" : "text-dorothy-foreground";
  
  return (
    <Card className="p-8 hover-elevate transition-transform duration-300">
      <div className="flex flex-col items-center text-center space-y-6">
        {/* Doctor Image */}
        <div className="relative">
          <img
            src={imageUrl}
            alt={`${name} - ${title}`}
            className="w-48 h-48 md:w-64 md:h-64 rounded-full object-cover border-4 border-primary/10"
          />
          <div className={`absolute -bottom-2 -right-2 ${iconBgColor} ${iconTextColor} rounded-full p-3`}>
            <Stethoscope className="h-6 w-6" />
          </div>
        </div>

        {/* Doctor Info */}
        <div className="space-y-3">
          <h3 className="text-2xl md:text-3xl font-semibold text-foreground" data-testid={`text-doctor-name-${name.toLowerCase().replace(/\s+/g, "-")}`}>
            {name}
          </h3>
          <p className="text-sm font-medium text-muted-foreground tracking-wide uppercase">
            {title}
          </p>
          
          {/* Highlight Badge */}
          <Badge 
            variant="outline" 
            className={`text-xs px-3 py-1 font-semibold ${
              isSoham 
                ? 'border-soham text-soham bg-soham/10' 
                : 'border-dorothy text-dorothy bg-dorothy/10'
            }`}
          >
            {highlight}
          </Badge>
        </div>

        {/* Specializations */}
        <div className="w-full space-y-2">
          <h4 className="text-sm font-medium text-foreground">Key Specializations:</h4>
          <ul className="space-y-1">
            {specializations.slice(0, 3).map((spec, index) => (
              <li key={index} className="text-sm text-muted-foreground">
                • {spec}
              </li>
            ))}
          </ul>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 w-full">
          <Link href={profileLink}>
            <Button variant="default" className="w-full" data-testid={`button-learn-more-${name.toLowerCase().replace(/\s+/g, "-")}`}>
              Learn More
            </Button>
          </Link>
          <Link href="/locations">
            <Button variant="outline" className="w-full gap-2" data-testid={`button-book-${name.toLowerCase().replace(/\s+/g, "-")}`}>
              <Calendar className="h-4 w-4" />
              Book Appointment
            </Button>
          </Link>
        </div>
      </div>
    </Card>
  );
}

import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Award, Calendar } from "lucide-react";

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
          <div className="absolute -bottom-2 -right-2 bg-primary text-primary-foreground rounded-full p-3">
            <Award className="h-6 w-6" />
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
          <Badge variant="outline" className="text-xs px-3 py-1">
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
            <a className="flex-1">
              <Button variant="default" className="w-full" data-testid={`button-learn-more-${name.toLowerCase().replace(/\s+/g, "-")}`}>
                Learn More
              </Button>
            </a>
          </Link>
          <Link href="/contact">
            <a className="flex-1">
              <Button variant="outline" className="w-full gap-2" data-testid={`button-book-${name.toLowerCase().replace(/\s+/g, "-")}`}>
                <Calendar className="h-4 w-4" />
                Book Appointment
              </Button>
            </a>
          </Link>
        </div>
      </div>
    </Card>
  );
}

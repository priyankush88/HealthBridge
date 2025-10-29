import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, LucideIcon } from "lucide-react";
import { Link } from "wouter";

interface ExpertiseCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  link: string;
}

export default function ExpertiseCard({
  icon: Icon,
  title,
  description,
  link,
}: ExpertiseCardProps) {
  return (
    <Card className="p-6 hover-elevate transition-all duration-300 min-h-[280px] flex flex-col">
      <div className="flex-1 space-y-4">
        <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
          <Icon className="h-6 w-6 text-primary" />
        </div>
        
        <h3 className="text-xl md:text-2xl font-semibold text-foreground" data-testid={`text-expertise-${title.toLowerCase().replace(/\s+/g, "-")}`}>
          {title}
        </h3>
        
        <p className="text-sm text-muted-foreground leading-relaxed">
          {description}
        </p>
      </div>
      
      <Link href={link}>
        <a className="mt-4">
          <Button variant="ghost" className="gap-2 px-0 hover:gap-3 transition-all" data-testid={`button-learn-more-${title.toLowerCase().replace(/\s+/g, "-")}`}>
            Learn More
            <ArrowRight className="h-4 w-4" />
          </Button>
        </a>
      </Link>
    </Card>
  );
}

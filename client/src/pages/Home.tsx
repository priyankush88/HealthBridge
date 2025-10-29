import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import DoctorCard from "@/components/DoctorCard";
import ExpertiseCard from "@/components/ExpertiseCard";
import { Hand, Heart, Award, MapPin, Phone } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";
import sohamImage from "@assets/Soham_1761704958467.png";
import dorothyImage from "@assets/Dorothy_1761704947773.png";

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary/5 via-background to-primary/5 py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto space-y-6 mb-16">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight" data-testid="text-hero-title">
              <span className="text-soham">HealthBridge</span>
            </h1>
            <p className="text-xl md:text-2xl font-semibold">
              <span className="text-dorothy">Expert Medical Care</span>
            </p>
            <p className="text-lg text-muted-foreground">
              Restoring Mobility. Nurturing Life. Expert Care for Every Journey.
            </p>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Specialists in Orthopaedics & Reproductive Medicine, based in Kolkata
            </p>
          </div>

          {/* Doctor Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            <DoctorCard
              name="Dr. Soham Ghosh"
              title="Orthopaedic & Hand Surgeon"
              imageUrl={sohamImage}
              specializations={[
                "Hand and wrist injuries",
                "Brachial plexus surgery",
                "Peripheral nerve ailments",
              ]}
              highlight="First MCh (Hand Surgery) in Eastern India"
              profileLink="/dr-soham"
            />
            <DoctorCard
              name="Dr. Dorothy Dessa"
              title="Reproductive Medicine Specialist"
              imageUrl={dorothyImage}
              specializations={[
                "In Vitro Fertilization (IVF)",
                "Intra Uterine Insemination (IUI)",
                "3D & 4D Ultrasonography",
              ]}
              highlight="Specialized Reproductive Medicine Expert"
              profileLink="/dr-dorothy"
            />
          </div>
        </div>
      </section>

      {/* Quick Contact Bar */}
      <section className="bg-card border-y py-6">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8">
            <div className="flex items-center gap-2 text-sm font-medium text-foreground">
              <MapPin className="h-5 w-5 text-primary" />
              Multiple Locations in Kolkata
            </div>
            <div className="flex gap-3">
              <a href="https://wa.me/919051067971" target="_blank" rel="noopener noreferrer">
                <Button variant="outline" size="sm" className="gap-2" data-testid="button-whatsapp-quick-soham">
                  <SiWhatsapp className="h-4 w-4" />
                  Dr. Soham
                </Button>
              </a>
              <a href="https://wa.me/919051067954" target="_blank" rel="noopener noreferrer">
                <Button variant="outline" size="sm" className="gap-2" data-testid="button-whatsapp-quick-dorothy">
                  <SiWhatsapp className="h-4 w-4" />
                  Dr. Dorothy
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Expertise Overview */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Our Areas of Expertise
            </h2>
            <p className="text-lg text-muted-foreground">
              Comprehensive medical care across orthopaedics and reproductive medicine
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            <ExpertiseCard
              icon={Hand}
              title="Hand & Microsurgery"
              description="Specialized care for hand and wrist injuries, brachial plexus surgery, peripheral nerve ailments, and microvascular procedures."
              link="/expertise#hand-surgery"
            />
            <ExpertiseCard
              icon={Heart}
              title="Reproductive Medicine"
              description="Comprehensive fertility treatments including IVF, IUI, and advanced reproductive technologies with personalized care."
              link="/expertise#reproductive-medicine"
            />
            <ExpertiseCard
              icon={Award}
              title="Advanced Orthopaedics"
              description="Expert orthopaedic care including arthroscopy, sports surgery, tendon repair, and reconstruction procedures."
              link="/expertise#orthopaedics"
            />
          </div>

          <div className="text-center mt-12">
            <Link href="/expertise">
              <Button size="lg" data-testid="button-view-all-expertise">
                View All Specializations
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-card py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Why Choose HealthBridge?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <Card className="p-6 text-center space-y-4">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mx-auto">
                <Award className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground">Expert Credentials</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Our doctors bring advanced qualifications and pioneering expertise in their respective fields.
              </p>
            </Card>

            <Card className="p-6 text-center space-y-4">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mx-auto">
                <Heart className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground">Patient-First Approach</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Compassionate care tailored to each patient's unique needs and circumstances.
              </p>
            </Card>

            <Card className="p-6 text-center space-y-4">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mx-auto">
                <MapPin className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground">Convenient Locations</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Multiple consulting locations across Kolkata for easy accessibility.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <Card className="p-8 md:p-12 text-center max-w-4xl mx-auto bg-primary/5 border-primary/20">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Ready to Get Started?
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Book an appointment with our expert doctors and take the first step towards better health.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button size="lg" className="gap-2" data-testid="button-contact-us">
                  <Phone className="h-5 w-5" />
                  Contact Us
                </Button>
              </Link>
              <Link href="/locations">
                <Button size="lg" variant="outline" className="gap-2" data-testid="button-view-locations">
                  <MapPin className="h-5 w-5" />
                  View Locations
                </Button>
              </Link>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
}

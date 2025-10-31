import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import TimelineItem from "@/components/TimelineItem";
import CertificateGrid from "@/components/CertificateGrid";
import { Link } from "wouter";
import { Stethoscope, Award, Calendar, Mail, Phone } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";
import dorothyImage from "@assets/Dorothy_1761704947773.png";
import cert1Image from "@assets/image_1761790361126.png";
import cert2Image from "@assets/image_1761790405927.png";

export default function DrDorothy() {
  // Certificate images array - Add new certificates here
  const certificates = [
    { 
      src: cert1Image, 
      alt: "Letter of Recommendation from Milann - Dr. Dorothy Dessa",
      title: "Letter of Recommendation - Milann"
    },
    { 
      src: cert2Image, 
      alt: "FNB Certificate - National Board of Examinations",
      title: "FNB Reproductive Medicine Certificate"
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Dr. Dorothy Dessa - Orange Theme Section */}
      <section className="bg-dorothy-light py-4 md:py-8">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-6xl">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-dorothy mb-4" data-testid="text-section-dorothy">
              Dr. Dorothy Dessa
            </h1>
            <p className="text-xl font-medium text-dorothy/90 mb-2">
              Reproductive Medicine Specialist
            </p>
            <p className="text-base text-foreground/70 max-w-2xl mx-auto">
              Nurturing Life Through Expert Fertility Care & Reproductive Medicine
            </p>
          </div>

          <Card className="p-8 md:p-12 bg-background border-dorothy/20">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
              <div className="text-center lg:text-left">
                <div className="relative inline-block">
                  <img
                    src={dorothyImage}
                    alt="Dr. Dorothy Dessa"
                    className="w-64 h-64 rounded-lg object-cover border-4 border-dorothy/20 mx-auto"
                  />
                  <div className="absolute -bottom-3 -right-3 bg-dorothy text-dorothy-foreground rounded-full p-3">
                    <Stethoscope className="h-6 w-6" />
                  </div>
                </div>
              </div>

              <div className="lg:col-span-2 space-y-6">
                <div>
                  <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2" data-testid="text-doctor-dorothy">
                    Dr. Dorothy Dessa
                  </h2>
                  <p className="text-lg font-medium text-dorothy mb-4">
                    FNB (Reproductive Medicine), MS (OBG), MBBS
                  </p>
                  <Badge className="mb-4 bg-dorothy hover:bg-dorothy/90 text-dorothy-foreground border-dorothy">
                    Specialized Reproductive Medicine Expert
                  </Badge>
                  <p className="text-base text-muted-foreground leading-relaxed">
                    Former Consultant in Reproductive Medicine at Milann - The Fertility Centre, Bangalore. One of the few qualified reproductive medicine and surgery specialists with extensive IVF expertise.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-3">Key Specializations</h3>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {[
                      "In Vitro Fertilization (IVF)",
                      "Intra Uterine Insemination (IUI)",
                      "3D and 4D Ultrasonography",
                      "Male infertility treatment",
                      "Endoscopic surgery",
                      "Clinical Embryology",
                    ].map((spec, index) => (
                      <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <span className="text-dorothy mt-1">•</span>
                        {spec}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-3">Key Achievements</h3>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2 text-sm text-muted-foreground">
                      <Award className="h-5 w-5 text-dorothy flex-shrink-0 mt-0.5" />
                      Independent IVF procedures (Oocyte retrieval, Embryo transfers)
                    </li>
                    <li className="flex items-start gap-2 text-sm text-muted-foreground">
                      <Award className="h-5 w-5 text-dorothy flex-shrink-0 mt-0.5" />
                      Contributing author to medical textbooks on ART and infertility
                    </li>
                    <li className="flex items-start gap-2 text-sm text-muted-foreground">
                      <Award className="h-5 w-5 text-dorothy flex-shrink-0 mt-0.5" />
                      Second prize in poster presentation at BOGSCON 2017
                    </li>
                  </ul>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-4">
                  <a href="tel:+919051067954">
                    <Button className="gap-2 w-full sm:w-auto bg-dorothy hover:bg-dorothy/90 text-dorothy-foreground border-dorothy" data-testid="button-call-dorothy">
                      <Phone className="h-4 w-4" />
                      +91 90510 67954
                    </Button>
                  </a>
                  <a href="https://wa.me/919051067954" target="_blank" rel="noopener noreferrer">
                    <Button className="gap-2 w-full sm:w-auto bg-[#25D366] hover:bg-[#20BA5A]" data-testid="button-whatsapp-dorothy">
                      <SiWhatsapp className="h-4 w-4" />
                      WhatsApp
                    </Button>
                  </a>
                  <a href="mailto:drdorothydessa@gmail.com">
                    <Button variant="outline" className="gap-2 w-full sm:w-auto border-dorothy text-dorothy hover:bg-dorothy/10" data-testid="button-email-dorothy">
                      <Mail className="h-4 w-4" />
                      Email
                    </Button>
                  </a>
                </div>
              </div>
            </div>

            <div className="pt-12 border-t border-dorothy/10">
              <h3 className="text-2xl font-semibold text-foreground mb-6">Educational Background</h3>
              <div className="max-w-3xl">
                <TimelineItem
                  year="2021-2023"
                  degree="FNB Reproductive Medicine"
                  institution="Bangalore Assisted Conception Centre"
                  color="dorothy"
                />
                <TimelineItem
                  year="2012-2015"
                  degree="MS Obstetrics and Gynaecology"
                  institution="Calcutta National Medical College and Hospital"
                  color="dorothy"
                />
                <TimelineItem
                  year="2002-2008"
                  degree="MBBS"
                  institution="R.G. Kar Medical College and Hospital, Kolkata"
                  color="dorothy"
                  isLast
                />
              </div>
            </div>

            <div className="mt-12 pt-12 border-t border-dorothy/10">
              <h3 className="text-2xl font-semibold text-foreground mb-6">Certifications & Awards</h3>
              <CertificateGrid certificates={certificates} theme="orange" />
            </div>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-4xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Ready to Start Your Fertility Journey?
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            View our consulting locations and book an appointment with Dr. Dorothy Dessa
          </p>
          <Link href="/locations">
            <Button size="lg" className="gap-2 bg-dorothy hover:bg-dorothy/90 text-dorothy-foreground" data-testid="button-book-appointment-dorothy">
              <Calendar className="h-5 w-5" />
              View Locations & Book Appointment
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}

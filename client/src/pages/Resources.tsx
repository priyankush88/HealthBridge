import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { BookOpen, FileText, Calendar } from "lucide-react";

export default function Resources() {
  return (
    <div className="min-h-screen py-16">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-4xl">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4" data-testid="text-resources-title">
            Patient Corner
          </h1>
          <p className="text-lg text-muted-foreground">
            Educational content to help you make informed healthcare decisions
          </p>
        </div>

        <div className="space-y-12">
          {/* Fertility Article 1 - Orange Background */}
          <div className="bg-dorothy-light rounded-lg p-1">
            <Card className="p-8 hover-elevate transition-all border-dorothy/20">
              <div className="flex gap-4 mb-4">
                <div className="w-12 h-12 rounded-lg bg-dorothy/10 flex items-center justify-center flex-shrink-0">
                  <BookOpen className="h-6 w-6 text-dorothy" />
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl md:text-3xl font-semibold text-foreground mb-3">
                    When Should You Visit a Fertility Specialist?
                  </h2>
                <p className="text-base text-muted-foreground leading-relaxed mb-4">
                  Understanding when to seek help from a reproductive medicine specialist can significantly improve your chances of conception.
                </p>
                
                <div className="space-y-4 text-sm text-muted-foreground">
                  <div>
                    <h3 className="font-semibold text-foreground mb-2">Age-Related Guidelines:</h3>
                    <ul className="space-y-1 ml-4">
                      <li>• Under 35: After 12 months of trying to conceive naturally</li>
                      <li>• 35-40: After 6 months of unsuccessful attempts</li>
                      <li>• Over 40: Immediate consultation recommended</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-semibold text-foreground mb-2">Medical Conditions Requiring Earlier Consultation:</h3>
                    <ul className="space-y-1 ml-4">
                      <li>• Irregular or absent menstrual cycles</li>
                      <li>• History of pelvic inflammatory disease or endometriosis</li>
                      <li>• Previous ectopic pregnancy or recurrent miscarriages</li>
                      <li>• Known reproductive health issues (PCOS, fibroids)</li>
                      <li>• Male factor concerns (low sperm count, erectile dysfunction)</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-semibold text-foreground mb-2">What to Expect at Your First Visit:</h3>
                    <p className="leading-relaxed">
                      During your initial consultation, Dr. Dorothy Dessa will review your medical history, conduct necessary examinations, and may recommend fertility testing for both partners. This comprehensive evaluation helps create a personalized treatment plan tailored to your specific needs.
                    </p>
                  </div>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Ortho Article - Blue Background */}
          <div className="bg-soham-light rounded-lg p-1">
            <Card className="p-8 hover-elevate transition-all border-soham/20">
              <div className="flex gap-4 mb-4">
                <div className="w-12 h-12 rounded-lg bg-soham/10 flex items-center justify-center flex-shrink-0">
                  <FileText className="h-6 w-6 text-soham" />
              </div>
                <div className="flex-1">
                  <h2 className="text-2xl md:text-3xl font-semibold text-foreground mb-3">
                    How to Know if a Hand Injury Needs Surgery
                  </h2>
                <p className="text-base text-muted-foreground leading-relaxed mb-4">
                  Not all hand injuries require surgical intervention, but knowing when to seek specialized care is crucial for optimal recovery.
                </p>
                
                <div className="space-y-4 text-sm text-muted-foreground">
                  <div>
                    <h3 className="font-semibold text-foreground mb-2">Immediate Medical Attention Required:</h3>
                    <ul className="space-y-1 ml-4">
                      <li>• Severe bleeding that won't stop with direct pressure</li>
                      <li>• Deep cuts that expose bone, tendon, or joint</li>
                      <li>• Obvious deformity or misalignment</li>
                      <li>• Complete or partial amputation</li>
                      <li>• Inability to move fingers or severe loss of sensation</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-semibold text-foreground mb-2">Signs That May Require Surgery:</h3>
                    <ul className="space-y-1 ml-4">
                      <li>• Persistent pain after initial treatment</li>
                      <li>• Progressive weakness or loss of grip strength</li>
                      <li>• Numbness or tingling that doesn't improve</li>
                      <li>• Inability to fully extend or flex fingers</li>
                      <li>• Visible deformity or abnormal positioning</li>
                      <li>• Signs of infection (redness, warmth, swelling, pus)</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-semibold text-foreground mb-2">Common Surgical Interventions:</h3>
                    <p className="leading-relaxed mb-2">
                      Dr. Soham Ghosh specializes in various hand surgery procedures including:
                    </p>
                    <ul className="space-y-1 ml-4">
                      <li>• Fracture fixation for broken bones</li>
                      <li>• Tendon repair for cuts or tears</li>
                      <li>• Nerve reconstruction for nerve injuries</li>
                      <li>• Carpal tunnel release for nerve compression</li>
                      <li>• Trigger finger release</li>
                      <li>• Microvascular surgery for replantation</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-semibold text-foreground mb-2">Recovery and Rehabilitation:</h3>
                    <p className="leading-relaxed">
                      Post-surgical hand therapy is often essential for optimal recovery. Dr. Ghosh works closely with specialized hand therapists to ensure comprehensive rehabilitation and the best possible functional outcomes.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            </Card>
          </div>

          {/* Fertility Article 2 - Orange Background */}
          <div className="bg-dorothy-light rounded-lg p-1">
            <Card className="p-8 hover-elevate transition-all border-dorothy/20">
              <div className="flex gap-4 mb-4">
                <div className="w-12 h-12 rounded-lg bg-dorothy/10 flex items-center justify-center flex-shrink-0">
                  <Calendar className="h-6 w-6 text-dorothy" />
              </div>
                <div className="flex-1">
                  <h2 className="text-2xl md:text-3xl font-semibold text-foreground mb-3">
                    Preparing for Your IVF Treatment
                  </h2>
                <p className="text-base text-muted-foreground leading-relaxed mb-4">
                  Proper preparation can significantly improve your IVF experience and success rates.
                </p>
                
                <div className="space-y-4 text-sm text-muted-foreground">
                  <div>
                    <h3 className="font-semibold text-foreground mb-2">Before Starting IVF:</h3>
                    <ul className="space-y-1 ml-4">
                      <li>• Complete all recommended fertility tests</li>
                      <li>• Maintain a healthy weight through balanced diet and exercise</li>
                      <li>• Take prescribed prenatal vitamins and supplements</li>
                      <li>• Quit smoking and limit alcohol consumption</li>
                      <li>• Manage stress through meditation or counseling</li>
                      <li>• Ensure adequate sleep and rest</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-semibold text-foreground mb-2">During Treatment:</h3>
                    <ul className="space-y-1 ml-4">
                      <li>• Follow medication schedules precisely as directed</li>
                      <li>• Attend all monitoring appointments</li>
                      <li>• Stay hydrated and eat nutritious meals</li>
                      <li>• Avoid strenuous exercise during stimulation</li>
                      <li>• Communicate any concerns with your doctor</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-semibold text-foreground mb-2">Post-Transfer Care:</h3>
                    <ul className="space-y-1 ml-4">
                      <li>• Rest for 24-48 hours after embryo transfer</li>
                      <li>• Avoid heavy lifting and intense physical activity</li>
                      <li>• Continue prescribed medications</li>
                      <li>• Wait for the recommended time before taking a pregnancy test</li>
                      <li>• Maintain a positive mindset with support from loved ones</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
            </Card>
          </div>

          {/* CTA */}
          <Card className="p-8 text-center bg-primary/5 border-primary/20">
            <h3 className="text-2xl font-semibold text-foreground mb-4">
              Have More Questions?
            </h3>
            <p className="text-base text-muted-foreground mb-6">
              Our doctors are here to help. Schedule a consultation to discuss your specific concerns.
            </p>
            <Link href="/contact">
              <Button size="lg" data-testid="button-schedule-consultation">
                Schedule a Consultation
              </Button>
            </Link>
          </Card>
        </div>
      </div>
    </div>
  );
}

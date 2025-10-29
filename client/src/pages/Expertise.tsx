import { Card } from "@/components/ui/card";
import FAQItem from "@/components/FAQItem";
import ExpertiseCard from "@/components/ExpertiseCard";
import { Hand, Heart, Bone, Activity, Microscope, Baby } from "lucide-react";

export default function Expertise() {
  return (
    <div className="min-h-screen py-16">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-6xl">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4" data-testid="text-expertise-title">
            Our Areas of Expertise
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Comprehensive medical care across orthopaedics, hand microsurgery, and reproductive medicine
          </p>
        </div>

        {/* Orthopaedics & Hand Surgery Section */}
        <section id="hand-surgery" className="mb-20 scroll-mt-24">
          <div className="mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Orthopaedics & Hand Microsurgery
            </h2>
            <p className="text-lg text-muted-foreground">
              Expert care by Dr. Soham Ghosh, First MCh (Hand Surgery) in Eastern India
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            <ExpertiseCard
              icon={Hand}
              title="Hand & Wrist Injuries"
              description="Comprehensive treatment for fractures, dislocations, and soft tissue injuries of the hand and wrist."
              link="/about#dr-soham"
            />
            <ExpertiseCard
              icon={Activity}
              title="Brachial Plexus Surgery"
              description="Advanced surgical techniques for nerve injuries affecting shoulder, arm, and hand function."
              link="/about#dr-soham"
            />
            <ExpertiseCard
              icon={Microscope}
              title="Microvascular Surgery"
              description="Precision microsurgery for complex reconstructions and replantation procedures."
              link="/about#dr-soham"
            />
            <ExpertiseCard
              icon={Bone}
              title="Tendon Repair"
              description="Expert tendon reconstruction and repair for restored hand function and mobility."
              link="/about#dr-soham"
            />
            <ExpertiseCard
              icon={Activity}
              title="Peripheral Nerve Ailments"
              description="Diagnosis and treatment of carpal tunnel syndrome, nerve compressions, and injuries."
              link="/about#dr-soham"
            />
            <ExpertiseCard
              icon={Hand}
              title="Sports Surgery"
              description="Arthroscopic procedures and sports injury management for athletes and active individuals."
              link="/about#dr-soham"
            />
          </div>

          <Card className="p-8">
            <h3 className="text-2xl font-semibold text-foreground mb-6">
              Common Conditions Treated
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                "Carpal Tunnel Syndrome",
                "Trigger Finger",
                "Hand & Wrist Fractures",
                "Tendon Injuries",
                "Nerve Compressions",
                "Hand Infections",
                "Dupuytren's Contracture",
                "Sports-related Hand Injuries",
              ].map((condition, index) => (
                <div key={index} className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0" />
                  <span className="text-sm text-muted-foreground">{condition}</span>
                </div>
              ))}
            </div>
          </Card>

          <div className="mt-12">
            <h3 className="text-2xl font-semibold text-foreground mb-6">
              Frequently Asked Questions - Hand Surgery
            </h3>
            <Card>
              <FAQItem
                question="When should I consult a hand surgeon?"
                answer="You should consult a hand surgeon if you experience persistent pain, numbness, tingling, or loss of function in your hand or wrist. Immediate consultation is recommended for severe injuries, deep cuts, or suspected fractures."
              />
              <FAQItem
                question="What is the recovery time for hand surgery?"
                answer="Recovery time varies depending on the procedure. Minor procedures may require 2-4 weeks, while complex surgeries like tendon repair or nerve reconstruction may take several months. Your surgeon will provide a personalized recovery timeline."
              />
              <FAQItem
                question="Do I need surgery for carpal tunnel syndrome?"
                answer="Not all cases require surgery. Many patients respond well to conservative treatments like splinting and medication. Surgery is recommended when symptoms are severe, persistent, or when there's evidence of nerve damage."
              />
            </Card>
          </div>
        </section>

        {/* Reproductive Medicine Section */}
        <section id="reproductive-medicine" className="scroll-mt-24">
          <div className="mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Gynecology & Reproductive Medicine
            </h2>
            <p className="text-lg text-muted-foreground">
              Expert fertility care by Dr. Dorothy Dessa, Specialized Reproductive Medicine Expert
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            <ExpertiseCard
              icon={Baby}
              title="In Vitro Fertilization (IVF)"
              description="Advanced IVF treatments with high success rates and personalized protocols."
              link="/about#dr-dorothy"
            />
            <ExpertiseCard
              icon={Heart}
              title="Intrauterine Insemination (IUI)"
              description="Effective fertility treatment with careful monitoring and timing optimization."
              link="/about#dr-dorothy"
            />
            <ExpertiseCard
              icon={Microscope}
              title="3D & 4D Ultrasonography"
              description="Advanced imaging for comprehensive fertility assessment and monitoring."
              link="/about#dr-dorothy"
            />
            <ExpertiseCard
              icon={Activity}
              title="Male Infertility"
              description="Comprehensive evaluation and treatment options for male factor infertility."
              link="/about#dr-dorothy"
            />
            <ExpertiseCard
              icon={Heart}
              title="Endoscopic Surgery"
              description="Minimally invasive fertility-preserving surgical procedures."
              link="/about#dr-dorothy"
            />
            <ExpertiseCard
              icon={Baby}
              title="Clinical Embryology"
              description="Expert embryo culture, selection, and cryopreservation techniques."
              link="/about#dr-dorothy"
            />
          </div>

          <Card className="p-8">
            <h3 className="text-2xl font-semibold text-foreground mb-6">
              Treatment Options Available
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                "IVF (In Vitro Fertilization)",
                "IUI (Intrauterine Insemination)",
                "ICSI (Intracytoplasmic Sperm Injection)",
                "Egg/Sperm Freezing",
                "Ovulation Induction",
                "Fertility Preservation",
                "Preimplantation Genetic Testing",
                "Donor Programs",
              ].map((treatment, index) => (
                <div key={index} className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0" />
                  <span className="text-sm text-muted-foreground">{treatment}</span>
                </div>
              ))}
            </div>
          </Card>

          <div className="mt-12">
            <h3 className="text-2xl font-semibold text-foreground mb-6">
              Frequently Asked Questions - Fertility Care
            </h3>
            <Card>
              <FAQItem
                question="When should I visit a fertility specialist?"
                answer="You should consult a fertility specialist if you've been trying to conceive for 12 months (or 6 months if you're over 35), have irregular periods, known reproductive health issues, or a history of recurrent pregnancy loss."
              />
              <FAQItem
                question="What is the success rate of IVF?"
                answer="Success rates vary based on age, health factors, and individual circumstances. Generally, success rates range from 30-50% per cycle for women under 35, with rates decreasing with age. Dr. Dessa will provide personalized assessments based on your specific situation."
              />
              <FAQItem
                question="How long does an IVF cycle take?"
                answer="A typical IVF cycle takes about 4-6 weeks from the start of ovarian stimulation to embryo transfer. This includes medication, egg retrieval, fertilization, and transfer. Your doctor will create a timeline specific to your treatment plan."
              />
              <FAQItem
                question="Is fertility treatment covered by insurance?"
                answer="Coverage varies by insurance provider and policy. We recommend checking with your insurance company about fertility treatment coverage. Our team can provide necessary documentation and assist with the process."
              />
            </Card>
          </div>
        </section>
      </div>
    </div>
  );
}

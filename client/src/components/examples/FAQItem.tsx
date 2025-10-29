import FAQItem from '../FAQItem';

export default function FAQItemExample() {
  return (
    <div className="p-8 max-w-2xl mx-auto bg-card rounded-lg">
      <FAQItem
        question="When should I consult a hand surgeon?"
        answer="You should consult a hand surgeon if you experience persistent pain, numbness, tingling, or loss of function in your hand or wrist. Immediate consultation is recommended for severe injuries, deep cuts, or suspected fractures."
      />
      <FAQItem
        question="What is the recovery time for hand surgery?"
        answer="Recovery time varies depending on the procedure. Minor procedures may require 2-4 weeks, while complex surgeries like tendon repair or nerve reconstruction may take several months. Your surgeon will provide a personalized recovery timeline."
      />
    </div>
  );
}

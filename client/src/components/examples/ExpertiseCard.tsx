import ExpertiseCard from '../ExpertiseCard';
import { Hand } from 'lucide-react';

export default function ExpertiseCardExample() {
  return (
    <div className="p-8 max-w-md mx-auto">
      <ExpertiseCard
        icon={Hand}
        title="Hand & Microsurgery"
        description="Specialized care for hand and wrist injuries, brachial plexus surgery, peripheral nerve ailments, and microvascular procedures."
        link="/expertise#hand-surgery"
      />
    </div>
  );
}

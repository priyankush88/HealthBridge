import DoctorCard from '../DoctorCard';
import sohamImage from '@assets/Soham_1761704958467.png';

export default function DoctorCardExample() {
  return (
    <div className="p-8 max-w-md mx-auto">
      <DoctorCard
        name="Dr. Soham Ghosh"
        title="Orthopaedic & Hand Surgeon"
        imageUrl={sohamImage}
        specializations={[
          "Hand and wrist injuries",
          "Brachial plexus surgery",
          "Peripheral nerve ailments"
        ]}
        highlight="First MCh (Hand Surgery) in Eastern India"
        profileLink="/about#dr-soham"
      />
    </div>
  );
}

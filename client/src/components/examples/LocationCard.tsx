import LocationCard from '../LocationCard';

export default function LocationCardExample() {
  return (
    <div className="p-8 max-w-2xl mx-auto">
      <LocationCard
        name="Institute of Neuroscience, Kolkata"
        address="6B AJC Bose Road, Beck Bagan, Kolkata-17"
        timing="Monday, Tuesday, Thursday: 10:00 AM - 2:00 PM"
        contact="+91 90510 67971"
        whatsapp="919051067971"
        mapUrl="https://maps.google.com/?q=Institute+of+Neuroscience+Kolkata"
      />
    </div>
  );
}

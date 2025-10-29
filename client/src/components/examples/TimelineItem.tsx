import TimelineItem from '../TimelineItem';

export default function TimelineItemExample() {
  return (
    <div className="p-8 max-w-2xl mx-auto">
      <TimelineItem
        year="2019-2022"
        degree="MCh Hand & Microsurgery"
        institution="Dr. Paul Brand Institute for Hand Surgery, CMCH, Vellore"
      />
      <TimelineItem
        year="2012-2015"
        degree="MS Orthopaedics"
        institution="Calcutta National Medical College and Hospital"
        isLast
      />
    </div>
  );
}

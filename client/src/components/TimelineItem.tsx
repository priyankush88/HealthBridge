interface TimelineItemProps {
  year: string;
  degree: string;
  institution: string;
  isLast?: boolean;
}

export default function TimelineItem({
  year,
  degree,
  institution,
  isLast = false,
}: TimelineItemProps) {
  return (
    <div className="flex gap-6">
      <div className="flex flex-col items-center">
        <div className="w-4 h-4 rounded-full bg-primary flex-shrink-0" />
        {!isLast && <div className="w-0.5 h-full bg-border mt-2" />}
      </div>
      <div className="pb-8 flex-1">
        <div className="font-semibold text-foreground mb-1">{year}</div>
        <div className="text-base font-medium text-foreground mb-1">{degree}</div>
        <div className="text-sm text-muted-foreground">{institution}</div>
      </div>
    </div>
  );
}

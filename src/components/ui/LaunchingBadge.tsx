interface LaunchingBadgeProps {
  label?: string;
  className?: string;
}

/** Displays a pulsing status indicator pill for upcoming launch announcements. */
export const LaunchingBadge = ({
  label = 'Launching Soon',
  className = '',
}: LaunchingBadgeProps) => {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full font-bold ${className}`}
    >
      <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75" />
        <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary" />
      </span>
      <span>{label}</span>
    </span>
  );
};


export function SpeedStreaks({ className = "" }: { className?: string }) {
  return (
    <div className={`speed-streaks ${className}`.trim()} aria-hidden="true">
      <i />
      <i />
      <i />
      <i />
      <i />
    </div>
  );
}

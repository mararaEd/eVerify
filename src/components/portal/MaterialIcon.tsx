export function MaterialIcon({
  name,
  className = "",
  filled = false,
  size,
}: {
  name: string;
  className?: string;
  filled?: boolean;
  size?: number;
}) {
  return (
    <span
      className={`material-symbols-outlined leading-none text-inherit ${className}`}
      style={{
        fontVariationSettings: filled ? '"FILL" 1' : undefined,
        fontSize: size,
      }}
    >
      {name}
    </span>
  );
}

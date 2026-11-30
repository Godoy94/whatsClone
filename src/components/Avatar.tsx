type AvatarProps = {
  initials: string;
  color: string;
  size?: "md" | "sm";
};

export function Avatar({ initials, color, size = "md" }: AvatarProps) {
  const dim = size === "sm" ? "h-10 w-10 text-sm" : "h-12 w-12 text-[15px]";
  return (
    <span
      aria-hidden="true"
      className={`grid shrink-0 place-items-center rounded-full font-semibold text-white ${dim}`}
      style={{ backgroundColor: color }}
    >
      {initials}
    </span>
  );
}

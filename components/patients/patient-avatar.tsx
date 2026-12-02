import { getInitials } from "@/lib/formatters";

export function PatientAvatar({
  name,
  size = "sm",
}: {
  name: string;
  size?: "sm" | "lg";
}) {
  const initials = getInitials(name);
  const sizeClass = size === "lg" ? "w-12 h-12 text-base" : "w-8 h-8 text-xs";

  return (
    <div
      className={`${sizeClass} rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center font-semibold text-primary shrink-0`}
    >
      {initials}
    </div>
  );
}
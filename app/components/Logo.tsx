import Image from "next/image";

export function Logo({
  size = "md",
  compact = false,
}: {
  size?: "md" | "lg";
  onDark?: boolean;
  compact?: boolean;
}) {
  const spec = compact
    ? { width: 120, height: 84, className: "h-10 w-auto rounded-lg sm:h-12" }
    : size === "lg"
      ? { width: 200, height: 140, className: "h-20 w-auto rounded-xl sm:h-24" }
      : { width: 148, height: 104, className: "h-14 w-auto rounded-lg" };

  return (
    <Image
      src="/logo.png"
      alt="Taste of Lahore Masala"
      width={spec.width}
      height={spec.height}
      priority={compact}
      className={`${spec.className} object-contain`}
    />
  );
}

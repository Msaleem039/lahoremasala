import Image from "next/image";

export function Logo({
  size = "md",
  onDark = false,
  compact = false,
}: {
  size?: "md" | "lg";
  onDark?: boolean;
  compact?: boolean;
}) {
  const spec = compact
    ? { width: 120, height: 84, className: "h-12 w-auto sm:h-14" }
    : size === "lg"
      ? { width: 200, height: 140, className: "h-20 w-auto sm:h-24" }
      : { width: 148, height: 104, className: "h-14 w-auto" };

  return (
    <span className={onDark ? "inline-flex rounded-xl bg-[#fff3e8] px-1.5 py-1" : "inline-flex"}>
      <Image
        src="/logo-mark.png"
        alt="Taste of Lahore Masala"
        width={spec.width}
        height={spec.height}
        priority={compact}
        className={`${spec.className} object-contain`}
      />
    </span>
  );
}

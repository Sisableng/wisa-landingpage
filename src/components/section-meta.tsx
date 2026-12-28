import { cn } from "@/lib/utils"

type SectionMetaProps = {
  label: string
  index: string
  dark?: boolean
  className?: string
}

export function SectionMeta({
  label,
  index,
  dark = false,
  className,
}: SectionMetaProps) {
  return (
    <div
      className={cn(
        "flex items-center justify-between gap-4 border-b pb-4 text-[11px] font-medium tracking-[0.2em] uppercase",
        dark
          ? "border-neutral-800 text-neutral-400"
          : "border-neutral-200 text-neutral-500",
        className
      )}
    >
      <span>{label}</span>
      <span className={dark ? "text-neutral-600" : "text-neutral-400"}>
        {index}
      </span>
    </div>
  )
}

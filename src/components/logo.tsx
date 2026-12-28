import { cn } from "cn"
import type { ComponentProps } from "react"

export default function Logo({ className, ...props }: ComponentProps<"img">) {
  return (
    <img
      src="/logo.svg"
      {...props}
      className={cn("size-14 h-auto md:size-17 md:h-auto", className)}
    />
  )
}

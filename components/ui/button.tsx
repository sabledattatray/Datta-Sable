import * as React from "react"
import { cn } from "@/lib/utils"

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link"
  size?: "default" | "sm" | "lg" | "icon"
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", ...props }, ref) => {
    
    const variantClasses = {
      default: "bg-[var(--accent)] text-[var(--color-on-accent)] hover:bg-[var(--brand-hover)] shadow-sm",
      destructive: "bg-red-500 text-white hover:bg-red-600 shadow-sm",
      outline: "border border-[var(--border)] bg-[var(--surface)] hover:bg-[var(--surface2)] text-[var(--text)]",
      secondary: "bg-[var(--surface2)] text-[var(--text)] hover:bg-[var(--surface)]",
      ghost: "hover:bg-[var(--surface2)] text-[var(--text)]",
      link: "text-[var(--accent)] underline-offset-4 hover:underline",
    }

    const sizeClasses = {
      default: "!h-8 px-4 py-2",
      sm: "!h-7 rounded-md px-3",
      lg: "!h-10 rounded-md px-8",
      icon: "!h-8 w-8",
    }

    return (
      <button
        className={cn(
          "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent)] disabled:pointer-events-none disabled:opacity-50",
          variantClasses[variant],
          sizeClasses[size],
          className
        )}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button }

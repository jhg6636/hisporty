import * as React from "react"

import { cn } from "@/lib/utils"

const Badge = React.forwardRef<
    HTMLDivElement,
    React.HTMLAttributes<HTMLDivElement> & {
        variant?: "default" | "secondary" | "success" | "warning" | "danger"
    }
>(({ className, variant = "default", ...props }, ref) => {
    const variants = {
        default: "bg-[--color-primary] text-[--color-primary-foreground]",
        secondary: "bg-[--color-secondary] text-[--color-secondary-foreground]",
        success: "bg-green-500 text-white",
        warning: "bg-[--color-accent] text-[--color-accent-foreground]",
        danger: "bg-red-500 text-white",
    }

    return (
        <div
            ref={ref}
            className={cn(
                "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors",
                variants[variant],
                className
            )}
            {...props}
        />
    )
})
Badge.displayName = "Badge"

export { Badge }

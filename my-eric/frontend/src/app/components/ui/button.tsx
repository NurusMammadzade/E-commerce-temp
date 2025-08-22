// src/components/ui/button.tsx
import * as React from "react";
import { cn } from "../lib/utils"; // optional: className birləşdirmək üçün
import { Slot } from "@radix-ui/react-slot";

const Button = React.forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "default" | "outline" }
>(({ className, variant = "default", ...props }, ref) => {
  return (
    <button
      ref={ref}
      className={cn(
        "inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none",
        variant === "outline" && "border border-gray-300 bg-white hover:bg-gray-100",
        variant === "default" && "bg-blue-500 text-white hover:bg-blue-600",
        className
      )}
      {...props}
    />
  );
});
Button.displayName = "Button";

export { Button };

"use client";

import { Button } from "@/components/ui/button";
import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";
import { cn } from "@/lib/utils";

const customButtonVariants = cva(
  "arena-button px-5 py-3 rounded-xl text-white font-rajdhani font-bold transition-all",
  {
    variants: {
      variant: {
        default: "bg-[#7f46f0] border border-transparent",
        outline: "bg-transparent border border-white/20",
        destructive: "bg-red-500/10 border border-red-500/30 text-red-400",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

interface CustomButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof customButtonVariants> {
  title: string;
  handleClick: () => void;
  restStyles?: string;
  disabled?: boolean;
  loading?: boolean;
}

export function CustomButton({
  title,
  handleClick,
  restStyles = "",
  disabled = false,
  loading = false,
  className,
  variant = "default",
  ...props
}: CustomButtonProps) {
  return (
    <Button
      onClick={handleClick}
      disabled={disabled || loading}
      variant={variant}
      className={cn(customButtonVariants({ variant }), restStyles, className)}
      {...props}
    >
      {loading ? "Loading..." : title}
    </Button>
  );
}

export default CustomButton;

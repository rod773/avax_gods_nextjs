"use client";

import { Button } from "@/components/ui/button";
import * as React from "react";
import { cn } from "@/lib/utils";

interface ActionButtonProps {
  title: string;
  handleClick: () => void;
  disabled?: boolean;
  className?: string;
}

export function ActionButton({
  title,
  handleClick,
  disabled = false,
  className,
}: ActionButtonProps) {
  return (
    <Button
      onClick={handleClick}
      disabled={disabled}
      className={cn(
        "min-h-14 border border-white/30 bg-white/5 p-1 text-center text-white transition-colors",
        "enabled:hover:border-yellow-300 enabled:hover:bg-white/10",
        "disabled:cursor-not-allowed disabled:opacity-45",
        "font-rajdhani text-[10px] font-bold leading-tight",
        className,
      )}
    >
      {title}
    </Button>
  );
}

export default ActionButton;

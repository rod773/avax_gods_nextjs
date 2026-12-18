"use client";

import {
  Alert as AlertPrimitive,
  AlertTitle,
  AlertDescription,
} from "@/components/ui/alert";
import * as React from "react";
import { cn } from "@/lib/utils";

interface AlertProps {
  type: "info" | "success" | "failure" | "destructive";
  message: string;
}

export function Alert({ type, message }: AlertProps) {
  const variantMap: Record<string, string> = {
    info: "border-blue-500/30 text-blue-300 bg-blue-500/5",
    success: "border-green-500/30 text-green-300 bg-green-500/5",
    failure: "border-red-500/30 text-red-300 bg-red-500/5",
    destructive: "border-red-500/30 text-red-300 bg-red-500/5",
  };

  return (
    <AlertPrimitive
      variant="destructive"
      className={cn(
        "p-4 rounded-lg font-rajdhani font-semibold text-sm",
        variantMap[type],
      )}
    >
      <AlertTitle>{message}</AlertTitle>
    </AlertPrimitive>
  );
}

export default Alert;

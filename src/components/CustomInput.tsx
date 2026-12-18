"use client";

import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import * as React from "react";

interface CustomInputProps {
  label: string;
  placeHolder: string;
  value: string;
  handleValueChange: (value: string) => void;
  type?: string;
  disabled?: boolean;
  className?: string;
}

export function CustomInput({
  label,
  placeHolder,
  value,
  handleValueChange,
  type = "text",
  disabled = false,
  className,
}: CustomInputProps) {
  return (
    <div className={cn("flex flex-col", className)}>
      <label className="arena-label font-rajdhani font-semibold text-xl text-white mb-2">
        {label}
      </label>
      <Input
        type={type}
        placeholder={placeHolder}
        value={value}
        onChange={(e) => handleValueChange(e.target.value)}
        disabled={disabled}
        className="arena-input bg-[#191d23] text-white p-4 rounded-md w-full border border-white/10 focus:border-[#7f46f0]/80 focus:ring-0 outline-none"
      />
    </div>
  );
}

export default CustomInput;

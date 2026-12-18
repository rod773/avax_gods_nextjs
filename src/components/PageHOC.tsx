"use client";

import * as React from "react";
import Image from "next/image";
import { logo } from "@/assets";

interface PageHOCProps {
  children: React.ReactNode;
  header: React.ReactNode;
  subheader: React.ReactNode;
}

export function PageHOC({
  children,
  header,
  subheader,
}: PageHOCProps) {
  return (
    <div className="hoc-container min-h-screen flex flex-col">
      <div className="hoc-content-box flex flex-col">
        <div className="arena-page-header flex items-start justify-between gap-20">
          <div className="arena-wallet-info">
            <Image src={logo} alt="Avax Gods" width={150} height={50} className="hoc-logo" />
          </div>
        </div>

        <div className="hoc-body-wrapper flex-1 flex flex-col">
          <div className="mb-6">
            {header}
          </div>
          <div className="mb-8 opacity-70 font-rajdhani text-sm font-medium uppercase tracking-widest text-white">
            {subheader}
          </div>
          <div className="flex-1">{children}</div>
        </div>

        <div className="hoc-footer mt-8 pt-6 border-t border-white/10 font-rajdhani text-xs text-[#73798d]">
          Made with 💜 by JavaScript Mastery
        </div>
      </div>
    </div>
  );
}

export default PageHOC;

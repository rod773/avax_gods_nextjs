"use client";

import { useRouter } from "next/navigation";
import { Alert } from "@/components";
import { battlegrounds } from "@/assets";
import { useGlobalContext } from "@/context/GameContext";
import * as React from "react";

export default function Battleground() {
  const router = useRouter();
  const { setBattleGround, setShowAlert, showAlert } = useGlobalContext();

  const handleBattleChoice = (ground: any) => {
    setBattleGround(ground.id);
    if (typeof window !== "undefined") {
      localStorage.setItem("battleground", ground.id);
    }
    setShowAlert({ status: true, type: "info", message: `${ground.name} is battle ready!` });
    setTimeout(() => {
      router.back();
    }, 1000);
  };

  return (
    <div className="battlegroundContainer min-h-screen bg-[#080a12] flex-col py-12 px-4">
      {showAlert.status && <Alert type={showAlert.type} message={showAlert.message} />}

      <h1 className="headText text-center font-rajdhani font-bold text-white sm:text-6xl text-4xl mb-12">
        Choose your <span className="text-[#7f46f0]">Battle</span> Ground
      </h1>

      <div className="battleGroundsWrapper flex-wrap mt-10 max-w-[1200px] mx-auto">
        {battlegrounds.map((ground) => (
          <button
            key={ground.id}
            type="button"
            aria-label={`Choose ${ground.name} battleground`}
            className={cn(
              "flex items-center justify-center sm:w-[420px] w-full h-[260px] p-2 bg-white/5 border border-white/10 rounded-lg cursor-pointer transition-all hover:-translate-y-[7px] hover:border-[#c8f169]/75 hover:shadow-[0_24px_56px_rgba(0,0,0,0.5)]_[0_0_24px_rgba(155,114,255,0.18)] m-4",
              "battleGroundCard battle-card",
            )}
            onClick={() => handleBattleChoice(ground)}
          >
            <img
              src={ground.image}
              alt=""
              className="battleGroundCardImg w-full h-full object-cover rounded-md"
              loading="eager"
            />
            <div className="info absolute bottom-4 left-4 right-4">
              <p className="battleGroundCardText font-rajdhani font-semibold text-2xl text-white">
                {ground.name}
              </p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(" ");
}

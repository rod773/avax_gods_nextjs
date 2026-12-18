"use client";

import { CustomButton } from "@/components/CustomButton";
import { useGlobalContext } from "@/context/GameContext";
import { useRouter } from "next/navigation";
import { useState } from "react";
import * as React from "react";
import { cn } from "@/lib/utils";

export function GameInfo() {
  const { gameData, quitBattle, setShowAlert } = useGlobalContext();
  const [toggleSidebar, setToggleSidebar] = useState(false);
  const router = useRouter();

  const handleBattleExit = () => {
    quitBattle();
    setShowAlert({
      status: true,
      type: "info",
      message: `You're quitting the ${gameData.activeBattle?.name}`,
    });
  };

  const gameRules = [
    "Card with the same defense and attack point will cancel each other out.",
    "Attack points from the attacking card will deduct the opposing player's health points.",
    "If P1 does not defend, their health will be deducted by P2's attack.",
    "If P1 defends, P2's attack is equal to P2's attack - P1's defense.",
    "If a player defends, they refill 3 Mana",
    "If a player attacks, they spend 3 Mana",
  ];

  return (
    <>
      <div className="gameInfoIconBox absolute right-2 top-1/2 z-30">
        <div
          className="gameInfoIcon flex items-center justify-center bg-[#7f46f0] w-10 h-10 rounded-md cursor-pointer"
          onClick={() => setToggleSidebar(true)}
        >
          <img
            src="https://raw.githubusercontent.com/rod773/avax_gods/main/client/src/assets/alertIcon.svg"
            alt="info"
            className="gameInfoIconImg w-3/5 h-3/5 object-contain invert"
            loading="eager"
          />
        </div>
      </div>

      <div
        className={cn(
          "gameInfoSidebar absolute p-6 right-0 top-0 h-screen rounded-md flex-col transition-all duration-300 bg-[#080a12]/94 backdrop-blur-3xl border-l border-white/10",
          toggleSidebar ? "translate-x-0" : "translate-x-full",
        )}
      >
        <div className="flex flex-col">
          <div className="gameInfoSidebarCloseBox flex justify-end mb-8">
            <div
              className="gameInfoSidebarClose flex items-center justify-center w-10 h-10 rounded-md bg-[#7f46f0] text-white font-rajdhani font-extrabold text-xl cursor-pointer"
              onClick={() => setToggleSidebar(false)}
            >
              X
            </div>
          </div>

          <h3 className="gameInfoHeading font-rajdhani font-bold text-white text-3xl mb-6">
            Game Rules:
          </h3>

          <div className="mt-3 space-y-3">
            {gameRules.map((rule, index) => (
              <p key={`game-rule-${index}`} className="gameInfoText font-rajdhani font-medium text-white text-xl">
                <span className="font-bold mr-2">{index + 1}</span>. {rule}
              </p>
            ))}
          </div>
        </div>

        <div className="flex justify-between gap-4 w-full mt-auto mt-10">
          <CustomButton
            title="Change Battleground"
            handleClick={() => router.push("/battleground")}
          />
          {gameData.activeBattle?.battleStatus === 1 && (
            <CustomButton title="Exit Battle" handleClick={handleBattleExit} />
          )}
        </div>
      </div>
    </>
  );
}

export default GameInfo;

"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { CustomButton, PageHOC } from "@/components";
import { useGlobalContext } from "@/context/GameContext";

export default function JoinBattle() {
  const router = useRouter();
  const { gameData } = useGlobalContext();

  useEffect(() => {
    if (gameData?.activeBattle?.battleStatus === 1) {
      router.push(`/battle/${gameData.activeBattle.name}`);
    }
  }, [gameData, router]);

  return (
    <PageHOC
      header={
        <>
          <h1 className="font-rajdhani font-bold text-white sm:text-6xl text-4xl mb-6">
            Join <span className="text-[#7f46f0]">a Battle</span>
          </h1>
          <p className="font-rajdhani text-[#a2a7b8] text-xl">
            Join already existing battles
          </p>
        </>
      }
      subheader=""
    >
      <h2 className="font-rajdhani font-semibold text-2xl text-white mb-3">
        Available Battles:
      </h2>

      <div className="joinContainer flex flex-col gap-3 mt-3 mb-5 battle-list border border-white/10 rounded-[14px] bg-white/5 overflow-hidden">
        {gameData.pendingBattles.length > 0 ? (
          gameData.pendingBattles
            .filter((battle: any) => battle.battleStatus !== 1)
            .map((battle: any, index: number) => (
              <div
                key={battle.name + index}
                className="flex justify-between items-center p-4 border-t border-white/8 hover:bg-white/5 transition-colors battle-list-item"
              >
                <p className="font-rajdhani font-normal text-xl text-white">
                  {index + 1}. {battle.name}
                </p>
                <CustomButton
                  title="Join"
                  handleClick={() =>
                    router.push(`/battle/${encodeURIComponent(battle.name)}`)
                  }
                />
              </div>
            ))
        ) : (
          <div className="flex flex-col items-center gap-5 p-8">
            <p className="font-rajdhani font-normal text-xl text-white">
              No open demo battles
            </p>
            <CustomButton
              title="Start a bot match"
              handleClick={() => router.push("/create-battle")}
            />
          </div>
        )}
      </div>

      <button
        type="button"
        className="arena-link w-fit border-0 p-0 bg-transparent text-[#c0aaff] text-[1.12rem] font-bold cursor-pointer transition-all hover:translate-x-[4px] hover:text-[#c8f169]"
        onClick={() => router.push("/create-battle")}
      >
        Or create a new battle
      </button>
    </PageHOC>
  );
}

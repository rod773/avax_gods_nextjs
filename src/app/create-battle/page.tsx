"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { CustomButton, CustomInput, PageHOC } from "@/components";
import { useGlobalContext } from "@/context/GameContext";

export default function CreateBattle() {
  const { gameData, battleName, setBattleName, createBattle } = useGlobalContext();
  const router = useRouter();

  useEffect(() => {
    if (gameData?.activeBattle?.battleStatus === 1) {
      router.push(`/battle/${encodeURIComponent(gameData.activeBattle.name)}`);
    }
  }, [gameData, router]);

  const [inputValue, setInputValue] = useState(battleName);

  useEffect(() => {
    setInputValue(battleName);
  }, [battleName]);

  const handleClick = () => {
    const battle = createBattle(inputValue);
    if (battle) {
      router.push(`/battle/${encodeURIComponent(battle.name)}`);
    }
  };

  return (
    <PageHOC
      header={
        <>
          <h1 className="font-rajdhani font-bold text-white sm:text-6xl text-4xl mb-6">
            Create <span className="text-[#7f46f0]">a new Battle</span>
          </h1>
          <p className="font-rajdhani text-[#a2a7b8] text-xl">
            Choose a battle name and face the Arena Guardian
          </p>
        </>
      }
      subheader=""
    >
      <div className="flex flex-col mb-20 w-full max-w-md">
        <CustomInput
          label="Battle"
          placeHolder="Enter battle name"
          value={inputValue}
          handleValueChange={setInputValue}
        />

        <CustomButton
          title="Fight the arena"
          handleClick={handleClick}
          restStyles="mt-6"
        />
      </div>

      <div className="mt-8 flex flex-col gap-4">
        <button
          type="button"
          className="arena-link w-fit border-0 p-0 bg-transparent text-[#c0aaff] text-[1.12rem] font-bold cursor-pointer transition-all hover:translate-x-[4px] hover:text-[#c8f169]"
          onClick={() => router.push("/join-battle")}
        >
          Browse demo battles
        </button>
        <button
          type="button"
          className="arena-link mt-1 w-fit border-0 p-0 bg-transparent text-[#c0aaff] text-[1.12rem] font-bold cursor-pointer transition-all hover:translate-x-[4px] hover:text-[#c8f169]"
          onClick={() => router.push("/home")}
        >
          Change your character
        </button>
      </div>
    </PageHOC>
  );
}

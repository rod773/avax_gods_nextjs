"use client";

import { CustomButton } from "@/components/CustomButton";
import { useGlobalContext } from "@/context/GameContext";
import { useRouter } from "next/navigation";
import * as React from "react";
import { cn } from "@/lib/utils";

export function GameLoad() {
  const { walletAddress } = useGlobalContext();
  const router = useRouter();

  return (
    <div className={cn("flexBetween gameLoadContainer absolute inset-0 z-10 w-full h-screen gameload flex-col")}>
      <div className="gameLoadBtnBox w-full flex justify-end px-8">
        <CustomButton
          title="Choose Battleground"
          handleClick={() => router.push("/battleground")}
          restStyles="mt-6"
        />
      </div>

      <div className="flex-1 flex items-center justify-center flex-col">
        <h1 className="headText text-center font-rajdhani font-bold text-white sm:text-6xl text-4xl">
          Waiting for a <br /> worthy opponent...
        </h1>
        <p className="gameLoadText font-rajdhani text-[#9eacc7] text-2xl mt-5 text-center">
          Protip: while you're waiting, choose your preferred battleground
        </p>

        <div className="gameLoadPlayersBox flex justify-evenly items-center mt-20">
          <div className="flex items-center justify-center flex-col">
            <img
              src="https://raw.githubusercontent.com/rod773/avax_gods/main/client/src/assets/player01.png"
              className="gameLoadPlayerImg md:w-36 w-24 md:h-36 h-24 object-contain rounded-full drop-shadow-lg"
              loading="eager"
            />
            <p className="gameLoadPlayerText mt-3 font-rajdhani text-white md:text-xl text-base">
              {walletAddress.slice(0, 30)}
            </p>
          </div>

          <h2 className="gameLoadVS font-rajdhani font-extrabold text-[#7f46f0] text-7xl mx-16">
            Vs
          </h2>

          <div className="flex items-center justify-center flex-col">
            <img
              src="https://raw.githubusercontent.com/rod773/avax_gods/main/client/src/assets/player02.png"
              className="gameLoadPlayerImg md:w-36 w-24 md:h-36 h-24 object-contain rounded-full drop-shadow-lg"
              loading="eager"
            />
            <p className="gameLoadPlayerText mt-3 font-rajdhani text-white md:text-xl text-base">
              ??????????
            </p>
          </div>
        </div>

        <div className="mt-10">
          <p className="infoText text-center mb-5 font-rajdhani font-medium text-[#7f46f0] text-lg cursor-pointer">
            OR
          </p>

          <CustomButton
            title="Join other battles"
            handleClick={() => router.push("/join-battle")}
          />
        </div>
      </div>
    </div>
  );
}

export default GameLoad;

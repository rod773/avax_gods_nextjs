"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { CustomButton, CustomInput } from "@/components";
import { useGlobalContext } from "@/context/GameContext";
import { characters } from "@/assets";
import { cn } from "@/lib/utils";

export default function Home() {
  const { gameData, registerPlayer, setShowAlert } = useGlobalContext();
  const router = useRouter();
  const [playerName, setPlayerName] = useState(gameData.player?.playerName || "");
  const [characterId, setCharacterId] = useState(
    (gameData.player?.characterId as string) || characters[0].id,
  );

  const handleClick = () => {
    if (!registerPlayer(playerName, characterId as any)) {
      setShowAlert({
        status: true,
        type: "failure",
        message: "Enter a name to join the arena.",
      });
      return;
    }

    setShowAlert({
      status: true,
      type: "info",
      message: gameData.player
        ? "Your player profile has been updated."
        : `${playerName.trim()} is ready for battle.`,
    });
    router.push("/create-battle");
  };

  useEffect(() => {
    if (gameData.activeBattle?.battleStatus === 1) {
      router.push(`/battle/${encodeURIComponent(gameData.activeBattle.name)}`);
    }
  }, [gameData, router]);

  const selectedCharacter = characters.find((c) => c.id === characterId);

  return (
    <div className="flex flex-col min-h-screen bg-[#080a12] text-white">
      <div className="arena-page-header flex items-start justify-between gap-20 px-8 py-6">
        <div className="arena-wallet-info">
          <button
            onClick={() => router.push("/login")}
            className="hoc-logo cursor-pointer transition-transform hover:-translate-y-[2px]"
          >
            ← Back
          </button>
        </div>
      </div>

      <div className="hoc-body-wrapper flex-1 flex flex-col max-w-[560px] mx-auto">
        <div className="mb-8">
          <h2 className="text-[clamp(2.7rem,5vw,4.5rem)] font-rajdhani font-bold text-white leading-[0.98] tracking-tight mb-6">
            Welcome to Avax Gods
          </h2>
          <p className="text-[#a2a7b8] text-[clamp(1.2rem,2vw,1.5rem)] leading-[1.4]">
            Local demo edition - No wallet or contract required
          </p>
        </div>

        <CustomInput
          label="Name"
          placeHolder="Enter your player name"
          value={playerName}
          handleValueChange={setPlayerName}
        />

        <fieldset className="mt-5 border-0 p-0 m-0">
          <legend className="mb-3 font-rajdhani text-lg font-semibold text-white">
            Choose your character
          </legend>
          <div className="character-grid">
            {characters.map((character) => (
              <button
                key={character.id}
                type="button"
                aria-label={`Choose ${character.name}`}
                aria-pressed={characterId === character.id}
                onClick={() => setCharacterId(character.id as any)}
                className={cn(
                  "character-option relative aspect-[3/4] overflow-hidden border border-white/16 rounded-[10px] bg-[#141622] cursor-pointer transition-all hover:-translate-y-[2px] hover:border-white/68 hover:shadow-lg",
                  characterId === character.id &&
                    "border-[#c8f169] shadow-[0_0_0_2px_rgba(200,241,105,0.18)]",
                )}
              >
                <img
                  src={character.image}
                  alt=""
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                  loading="eager"
                />
                <span className="character-option-name absolute inset-x-0 bottom-0 px-3 py-1 bg-gradient-to-t from-[#05060a]/95 to-[#05060a]/58 text-white text-[0.74rem] text-center truncate">
                  {character.name}
                </span>
              </button>
            ))}
          </div>
          <p className="mt-2 font-rajdhani text-sm text-white/70">
            Selected: {selectedCharacter?.name}
          </p>
        </fieldset>

        <CustomButton
          title={gameData.player ? "Save player profile" : "Enter the arena"}
          handleClick={handleClick}
          restStyles="mt-6"
        />
      </div>
    </div>
  );
}

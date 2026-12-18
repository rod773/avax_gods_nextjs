"use client";

import { motion } from "framer-motion";
import * as React from "react";
import { cn } from "@/lib/utils";

interface CardProps {
  card: any;
  title: string;
  restStyles?: string;
  cardRef?: React.RefObject<HTMLDivElement | null>;
}

const tiltVariants = {
  hover: { rotateX: 8, rotateY: 8 },
  rest: { rotateX: 0, rotateY: 0 },
};

const characterImages: Record<string, string> = {
  ace: "https://raw.githubusercontent.com/rod773/avax_gods/main/client/src/assets/Ace.png",
  bakezori: "https://raw.githubusercontent.com/rod773/avax_gods/main/client/src/assets/Bakezori.png",
  "black-solus": "https://raw.githubusercontent.com/rod773/avax_gods/main/client/src/assets/Black_Solus.png",
  calligrapher: "https://raw.githubusercontent.com/rod773/avax_gods/main/client/src/assets/Calligrapher.png",
  "chakri-avatar": "https://raw.githubusercontent.com/rod773/avax_gods/main/client/src/assets/Chakri_Avatar.png",
  coalfist: "https://raw.githubusercontent.com/rod773/avax_gods/main/client/src/assets/Coalfist.png",
  desolator: "https://raw.githubusercontent.com/rod773/avax_gods/main/client/src/assets/Desolator.png",
  "dusk-rigger": "https://raw.githubusercontent.com/rod773/avax_gods/main/client/src/assets/Dusk_Rigger.png",
  flamewreath: "https://raw.githubusercontent.com/rod773/avax_gods/main/client/src/assets/Flamewreath.png",
  furiosa: "https://raw.githubusercontent.com/rod773/avax_gods/main/client/src/assets/Furiosa.png",
  geomancer: "https://raw.githubusercontent.com/rod773/avax_gods/main/client/src/assets/Geomancer.png",
  "gore-horn": "https://raw.githubusercontent.com/rod773/avax_gods/main/client/src/assets/Gore_Horn.png",
  heartseeker: "https://raw.githubusercontent.com/rod773/avax_gods/main/client/src/assets/Heartseeker.png",
  "jade-monk": "https://raw.githubusercontent.com/rod773/avax_gods/main/client/src/assets/Jade_Monk.png",
  "kaido-expert": "https://raw.githubusercontent.com/rod773/avax_gods/main/client/src/assets/Kaido_Expert.png",
  katara: "https://raw.githubusercontent.com/rod773/avax_gods/main/client/src/assets/Katara.png",
  "ki-beholder": "https://raw.githubusercontent.com/rod773/avax_gods/main/client/src/assets/Ki_Beholder.png",
  kindling: "https://raw.githubusercontent.com/rod773/avax_gods/main/client/src/assets/Kindling.png",
  "lantern-fox": "https://raw.githubusercontent.com/rod773/avax_gods/main/client/src/assets/Lantern_Fox.png",
  mizuchi: "https://raw.githubusercontent.com/rod773/avax_gods/main/client/src/assets/Mizuchi.png",
  orizuru: "https://raw.githubusercontent.com/rod773/avax_gods/main/client/src/assets/Orizuru.png",
  "scarlet-viper": "https://raw.githubusercontent.com/rod773/avax_gods/main/client/src/assets/Scarlet_Viper.png",
  "storm-kage": "https://raw.githubusercontent.com/rod773/avax_gods/main/client/src/assets/Storm_Kage.png",
  suzumebachi: "https://raw.githubusercontent.com/rod773/avax_gods/main/client/src/assets/Suzumebachi.png",
  "tusk-boar": "https://raw.githubusercontent.com/rod773/avax_gods/main/client/src/assets/Tusk_Boar.png",
  "twilight-fox": "https://raw.githubusercontent.com/rod773/avax_gods/main/client/src/assets/Twilight_Fox.png",
  "void-talon": "https://raw.githubusercontent.com/rod773/avax_gods/main/client/src/assets/Void_Talon.png",
  whiplash: "https://raw.githubusercontent.com/rod773/avax_gods/main/client/src/assets/Whiplash.png",
  widowmaker: "https://raw.githubusercontent.com/rod773/avax_gods/main/client/src/assets/Widowmaker.png",
  xho: "https://raw.githubusercontent.com/rod773/avax_gods/main/client/src/assets/Xho.png",
};

export function Card({
  card,
  title,
  restStyles = "",
  cardRef,
}: CardProps) {
  const characterName = card?.playerName || title || "Unknown";
  const imageSrc = card?.characterId ? characterImages[card.characterId] : "";

  return (
    <motion.div
      ref={cardRef as React.Ref<HTMLDivElement>}
      whileHover={tiltVariants.hover}
      className={cn(
        "battle-card-container relative z-0 transition-all",
        restStyles,
      )}
    >
      {imageSrc ? (
        <img
          src={imageSrc}
          alt={characterName}
          className="cardImg w-full h-full object-contain"
          decoding="async"
          loading="eager"
        />
      ) : (
        <div className="cardImg w-full h-full bg-[#141622] flex items-center justify-center rounded">
          <span className="text-white/40 font-rajdhani text-sm">{characterName}</span>
        </div>
      )}

      <div className="cardPointContainer absolute sm:w-[40px] w-[32px] sm:h-[40px] h-[32px] rounded-[25px] bottom-[31.4%] sm:left-[21.2%] left-[22%] flex items-center justify-center">
        <p className="cardPoint text-yellow-400 font-rajdhani text-[20px] font-bold">
          {card?.att ?? "X"}
        </p>
      </div>

      <div className="cardPointContainer absolute sm:w-[40px] w-[32px] sm:h-[40px] h-[32px] rounded-[25px] bottom-[31.4%] sm:right-[14.2%] right-[15%] flex items-center justify-center">
        <p className="cardPoint text-red-700 font-rajdhani text-[20px] font-bold">
          {card?.def ?? "X"}
        </p>
      </div>

      <div className="cardTextContainer absolute w-full bottom-[13.5%] flex items-center justify-center px-8">
        <p className="cardText battle-card-title font-rajdhani font-bold text-white" title={title}>
          {title}
        </p>
      </div>
    </motion.div>
  );
}

export default Card;

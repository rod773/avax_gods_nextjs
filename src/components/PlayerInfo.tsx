"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface PlayerInfoProps {
  player: any;
  playerIcon: string;
  mt?: boolean;
}

export function PlayerInfo({ player, playerIcon, mt = false }: PlayerInfoProps) {
  const maxHealth = player?.maxHealth || 25;
  const healthPercent = player
    ? Math.max(0, Math.min(100, (player.health / maxHealth) * 100))
    : 0;
  const healthColor =
    healthPercent >= 48 ? "bg-green-500" : healthPercent >= 24 ? "bg-orange-500" : "bg-red-500";
  const maxMana = player?.maxMana || 10;
  const manaPercent = player
    ? Math.max(0, Math.min(100, (player.mana / maxMana) * 100))
    : 0;

  return (
    <div className={cn("flex items-center gap-3", mt ? "mt-4" : "mb-4")}>
      <img
        src={playerIcon}
        alt={player?.playerName || "Player"}
        className="w-14 h-14 object-contain rounded-full"
        loading="eager"
        decoding="async"
      />

      <div
        data-for={`Health-${mt ? "1" : "2"}`}
        data-tip={`Health: ${player?.health || 0}/${maxHealth}`}
        className={cn(
          "flex flex-row bg-white rounded-md p-2 min-w-[312px] min-h-[40px] bg-opacity-10 backdrop-blur-md mx-3",
          "playerHealth battle-health-bar",
        )}
      >
        <span className="shrink-0 font-rajdhani text-sm font-bold text-white">
          {player?.health || 0}/{maxHealth}
        </span>
        <div
          role="progressbar"
          aria-label={`${player?.playerName} health`}
          aria-valuemin={0}
          aria-valuemax={maxHealth}
          aria-valuenow={player?.health || 0}
          className="h-3 min-w-0 flex-1 overflow-hidden rounded-sm bg-white/20"
        >
          <div
            className={`h-full transition-all ${healthColor}`}
            style={{ width: `${healthPercent}%` }}
          />
        </div>
      </div>

      <div
        data-for={`Mana-${mt ? "1" : "2"}`}
        data-tip="Mana"
        className={cn(
          "flex items-center justify-center rounded-full text-white font-rajdhani font-extrabold text-2xl cursor-pointer",
          "glassEffect playerMana",
          mt ? "battle-opponent-mana" : "",
        )}
      >
        {player?.mana || 0}
      </div>
    </div>
  );
}

export default PlayerInfo;

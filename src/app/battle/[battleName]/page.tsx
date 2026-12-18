"use client";

export const dynamic = "force-dynamic";

import { useEffect, useRef } from "react";
import { useRouter, useParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CustomButton, GameInfo, PlayerInfo } from "@/components";
import { player02 as player02Icon } from "@/assets";
import { useGlobalContext } from "@/context/GameContext";
import { getCharacterAbilities, isOffensiveAbility } from "@/lib/abilities";
import { cn } from "@/lib/utils";
import type { Player } from "@/types";

export default function Battle() {
  const router = useRouter();
  const params = useParams();
  const battleName = (params as any).battleName as string | undefined;

  type BattlePlayer = Player & { att: string | number; def: string | number };

  const {
    gameData,
    battleGround,
    makeMove,
    createBattle,
    upgradePlayer,
    showAlert,
    player1Ref,
    player2Ref,
  } = useGlobalContext();

  const battle = gameData.activeBattle;
  const player1: BattlePlayer = gameData.player
    ? {
        ...gameData.player,
        att: gameData.player.attackStrength,
        def: gameData.player.defenseStrength,
      }
    : ({} as BattlePlayer);
  const player2: BattlePlayer = battle?.opponent
    ? {
        ...battle.opponent,
        att: "X",
        def: "X",
      }
    : ({} as BattlePlayer);
  const abilities = getCharacterAbilities(player1.characterId || "ace");
  const opponentAbilities = getCharacterAbilities(player2.characterId || "ace");
  const selectedOpponentAbility = opponentAbilities.find(
    (ability) =>
      ability.id === (battle?.pendingAction?.opponentAbilityId || battle?.moves?.[1]),
  );
  const opponentIsAttacking =
    battle?.pendingAction?.phase === "opponent-action" &&
    isOffensiveAbility(selectedOpponentAbility || null);
  const isFighting = Boolean(battle?.pendingAction);
  const playerWon = battle?.winner === player1.playerAddress;

  useEffect(() => {
    if (!battle) router.push("/create-battle");
  }, [battle, router]);

  const handleMove = (ability: { id: string }) => {
    makeMove(ability.id);
  };

  const handleNextArena = () => {
    const nextBattle = createBattle();
    if (nextBattle) {
      router.push(`/battle/${encodeURIComponent(nextBattle.name)}`);
    }
  };

  const renderOpponentAbilities = () => (
    <ul className="mt-2 space-y-2">
      {opponentAbilities.map((ability: any) => (
        <li
          key={ability.id}
          className={cn(
            "border-l-2 py-1 pl-2 text-sm font-rajdhani",
            selectedOpponentAbility?.id === ability.id
              ? "border-red-300 bg-red-950/50 text-white"
              : "border-white/20 text-white/70",
          )}
        >
          <span className="block text-sm font-bold text-white">{ability.name}</span>
          <span className="block text-xs">{ability.description}</span>
          <span className="block text-[10px] text-yellow-200">
            {ability.cost} mana
          </span>
        </li>
      ))}
    </ul>
  );

  if (!battle) return null;

  const cardLungeRight = {
    x: [0, 0, 42, 38, 12, 0],
    scale: [1, 1.02, 1.08, 1.08, 1.02, 1],
    transition: {
      duration: 0.9,
      ease: "cubicBezier(0.2, 0.75, 0.25, 1)",
      times: [0, 0.18, 0.42, 0.55, 0.74, 1],
    },
  };

  const cardLungeLeft = {
    x: [0, 0, -42, -38, -12, 0],
    scale: [1, 1.02, 1.08, 1.08, 1.02, 1],
    transition: {
      duration: 0.9,
      ease: "cubicBezier(0.2, 0.75, 0.25, 1)",
      times: [0, 0.18, 0.42, 0.55, 0.74, 1],
    },
  };

  const clashFlash = {
    opacity: [0, 0, 1, 1, 0, 0],
    scale: [0.4, 0.4, 1, 1, 0.4, 0.4],
    transition: {
      duration: 0.9,
      ease: "easeOut",
      times: [0, 0.3, 0.46, 0.58, 0.75, 1],
    },
  };

  return (
    <main className="battle-arena fixed inset-0 z-10 w-full h-screen min-h-[0] overflow-hidden bg-cover bg-no-repeat bg-center [background-image:url('https://raw.githubusercontent.com/rod773/avax_gods/main/client/src/assets/background/astral.jpg')]">
      {showAlert.status && (
        <div className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center px-4" role="status" aria-live="polite">
          <div
            className={cn(
              "max-w-[min(90vw,38rem)] border border-white/40 bg-black/85 px-6 py-4 text-center font-rajdhani text-lg font-bold text-white shadow-2xl backdrop-blur-md ring-2",
              showAlert.type === "success"
                ? "ring-green-400/70"
                : showAlert.type === "failure"
                  ? "ring-red-400/70"
                  : "ring-cyan-300/70",
            )}
          >
            {showAlert.message}
          </div>
        </div>
      )}

      {battle.battleStatus === 1 && (
        <aside className="battle-player-skills absolute left-4 top-1/2 -translate-y-1/2 z-20 w-64 rounded-sm border border-white/25 bg-black/75 p-4 shadow-xl backdrop-blur-md">
          <h2 className="col-span-5 mb-2 font-rajdhani text-sm font-bold uppercase text-white md:text-lg">
            {player1.playerName}&apos;s skills
          </h2>
          <div className="grid grid-cols-5 gap-1">
            {abilities.map((ability: any) => {
              const isWaiting = Boolean(battle.pendingAction);
              const canAfford = player1.mana >= ability.cost;
              return (
                <button
                  key={ability.id}
                  type="button"
                  disabled={isWaiting || !canAfford}
                  onClick={() => handleMove(ability)}
                  className={cn(
                    "min-h-20 border border-white/30 bg-white/5 p-3 text-center text-white transition-colors text-left",
                    "enabled:hover:border-yellow-300 enabled:hover:bg-white/10",
                    "disabled:cursor-not-allowed disabled:opacity-45",
                    "font-rajdhani text-base font-bold leading-tight",
                  )}
                  title={`${ability.description} Cost: ${ability.cost} mana`}
                >
                  <span className="block">{ability.name}</span>
                  <span className="mt-1 block text-xs text-white/70">
                    {ability.description}
                  </span>
                  <span className="mt-1 block text-[9px] text-yellow-200">
                    {ability.cost} mana
                  </span>
                </button>
              );
            })}
          </div>
        </aside>
      )}

      <aside className="battle-opponent-skills absolute right-4 top-1/2 -translate-y-1/2 z-20 w-64 rounded-sm border border-red-200/30 bg-black/75 p-3 shadow-xl backdrop-blur-md">
        <h2 className="font-rajdhani text-lg font-bold uppercase text-white mb-4">
          Arena skills · Tier {battle.tier || 1}
        </h2>
        {renderOpponentAbilities()}
      </aside>

      <div className="battle-opponent-info absolute z-10 top-[clamp(8px,2vh,20px)] left-1/2 -translate-x-1/2">
        <PlayerInfo player={player2} playerIcon={player02Icon} mt />
      </div>

      <section className="battle-center absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-5 w-max max-w-[min(100%,760px)] flex flex-col items-center justify-center">
        <div className="battle-round-info mb-5 max-w-[min(560px,80vw)] text-center">
          <p className="mb-1 text-center font-rajdhani text-sm font-semibold uppercase text-yellow-100">
            Arena tier {battle.tier || 1}
          </p>
          <p className="mb-2 text-center text-lg text-white">Round {battle.round}</p>
          <p className="mb-0 max-w-md text-center text-white" aria-live="polite">
            {battle.lastResult}
          </p>
        </div>

        <div className={cn("battle-card-row relative flex items-center justify-center gap-[clamp(8px,2vw,28px)]", isFighting ? "is-fighting" : "")}>
          <div
            className={cn(
              "battle-card-motion battle-card-motion-right relative will-change-transform",
              isFighting ? "is-fighting" : "",
            )}
          >
            <motion.div
              animate={
                isFighting
                  ? (cardLungeRight as any)
                  : ({ x: 0, scale: 1 } as any)
              }
            >
              <Card
                card={player2 as any}
                title={player2?.playerName || "Arena Guardian"}
                cardRef={player2Ref}
              />
            </motion.div>
          </div>
          <div
            className={cn(
              "battle-card-motion battle-card-motion-left relative will-change-transform",
              isFighting ? "is-fighting" : "",
            )}
          >
            <motion.div
              animate={
                isFighting
                  ? (cardLungeLeft as any)
                  : ({ x: 0, scale: 1 } as any)
              }
            >
              <Card card={player1 as any} title={player1?.playerName || "You"} cardRef={player1Ref} />
            </motion.div>
          </div>
          {isFighting && (
            <AnimatePresence>
              <motion.div
                initial={false}
                animate={(clashFlash as any)}
                className="absolute top-[48%] left-1/2 -translate-x-1/2 w-[clamp(36px,7vw,88px)] h-[clamp(36px,7vw,88px)] rounded-full bg-[radial-gradient(circle,_rgba(255,247,190,0.95)_,rgba(255,179,46,0.6)_22%_,rgba(255,76,42,0.12)_62%_,transparent_72%)] pointer-events-none"
                transition={{ duration: 0.9 }}
              />
            </AnimatePresence>
          )}
        </div>

        {battle.battleStatus !== 1 && !playerWon && (
          <CustomButton
            title="Fight again"
            handleClick={handleNextArena}
            restStyles="mt-5"
          />
        )}
      </section>

      <section
        aria-label="Your hero status"
        className={cn(
          "battle-hero-status fixed bottom-[max(8px,env(safe-area-inset-bottom))] left-1/2 -translate-x-1/2 z-20 w-[min(92vw,34rem)] px-3 py-2 text-white shadow-xl backdrop-blur-md border border-white/25 bg-black/80",
          opponentIsAttacking ? "hero-impact animate-[heroImpact_650ms_ease-in-out]" : "",
        )}
      >
        <div className="mb-1 flex items-center justify-between gap-3 font-rajdhani text-sm font-bold">
          <span className="truncate">{player1.playerName}</span>
          <span className="shrink-0 text-yellow-200">Attack +{player1.attackBonus || 0}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="shrink-0 font-rajdhani text-xs font-semibold">
            HP {player1.health}/{player1.maxHealth || 25}
          </span>
          <div
            role="progressbar"
            aria-label="Hero health"
            aria-valuemin={0}
            aria-valuemax={player1.maxHealth || 25}
            aria-valuenow={player1.health}
            className="h-2 flex-1 overflow-hidden bg-white/20"
          >
            <div
              className={cn(
                "h-full bg-green-500 transition-all",
                player1.health >= 12 ? "bg-green-500" : player1.health >= 6 ? "bg-orange-500" : "bg-red-500",
              )}
              style={{
                width: `${Math.max(0, Math.min(100, (player1.health / (player1.maxHealth || 25)) * 100))}%`,
              }}
            />
          </div>
        </div>
        <div className="mt-2 flex items-center gap-2">
          <span className="shrink-0 font-rajdhani text-xs font-semibold text-cyan-100">
            Mana {player1.mana}/{player1.maxMana || 10}
          </span>
          <div
            role="progressbar"
            aria-label="Hero mana"
            aria-valuemin={0}
            aria-valuemax={player1.maxMana || 10}
            aria-valuenow={player1.mana}
            className="h-2 flex-1 overflow-hidden bg-white/20"
          >
            <div
              className="h-full bg-cyan-400 transition-all"
              style={{
                width: `${Math.max(0, Math.min(100, (player1.mana / (player1.maxMana || 10)) * 100))}%`,
              }}
            />
          </div>
        </div>
      </section>

      {battle.battleStatus !== 1 && playerWon && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/60 p-4">
          <section className="max-h-[90vh] w-full max-w-xl overflow-y-auto border border-yellow-200/50 bg-black/90 p-4 text-white shadow-2xl backdrop-blur-md sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h2 className="font-rajdhani text-xl font-bold text-white">Victory rewards</h2>
              <span className="font-rajdhani text-sm text-yellow-200">+3 upgrade points earned</span>
            </div>
            <p className="mb-3 mt-1 font-rajdhani text-sm text-white/80">
              Available points: {player1.upgradePoints || 0}
            </p>
            <div className="grid grid-cols-3 gap-2 mb-6">
              {[
                { id: "health", label: "+5 max HP", current: `${player1.maxHealth || 25}/100` },
                { id: "mana", label: "+3 max mana", current: `${player1.maxMana || 10}/40` },
                { id: "attack", label: "+1 attack", current: `+${player1.attackBonus || 0}/12` },
              ].map((upgrade: any) => {
                const capped =
                  upgrade.id === "health"
                    ? player1.maxHealth >= 100
                    : upgrade.id === "mana"
                      ? player1.maxMana >= 40
                      : player1.attackBonus >= 12;
                const disabled = !player1.upgradePoints || capped;

                return (
                  <button
                    key={upgrade.id}
                    type="button"
                    disabled={disabled}
                    onClick={() => upgradePlayer(upgrade.id)}
                    className={cn(
                      "min-h-16 border border-white/25 bg-white/5 p-2 text-left font-rajdhani text-xs transition-colors",
                      "enabled:hover:border-yellow-200 disabled:opacity-40 sm:text-sm",
                    )}
                  >
                    <span className="block font-bold text-white">{upgrade.label}</span>
                    <span className="block text-white/65">{upgrade.current}</span>
                  </button>
                );
              })}
            </div>
            <CustomButton title="Enter next arena" handleClick={handleNextArena} restStyles="mt-5" />
          </section>
        </div>
      )}

      <GameInfo />
    </main>
  );
}

"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import type {
  GlobalContextValue,
  Player,
  Battle,
  AlertState,
  CharacterId,
  PendingAction,
} from "@/types";
import { rollAttack, randomCharacterId } from "@/lib/abilities";
import {
  getCharacterAbilities,
  resolveAbilityExchange,
} from "@/lib/abilities";
import { hasDemoAccess, grantDemoAccess } from "@/lib/demoAccess";
import { db } from "@/lib/db";
import { GetParams, SwitchNetwork, type GetParamsResponse } from "@/lib/web3";

const PLAYER_ADDRESS = "0x000000000000000000000000000000000000d001";
const OPPONENT_ADDRESS = "0x000000000000000000000000000000000000d002";

const GlobalContext = createContext<GlobalContextValue | null>(null);

export function GameContextProvider({ children }: { children: React.ReactNode }) {
  const [demoState, setDemoState] = useState<{
    player: Player | null;
    battles: Battle[];
    activeBattleId: string | null;
  }>({ player: null, battles: [], activeBattleId: null });

  const [battleGround, setBattleGround] = useState("bg-astral");
  const [showAlert, setShowAlert] = useState<AlertState>({
    status: false,
    type: "info",
    message: "",
  });
  const [battleName, setBattleName] = useState("");
  const [walletAddress, setWalletAddress] = useState(PLAYER_ADDRESS);
  const [isWalletConnected, setIsWalletConnected] = useState(false);
  const [web3Balance, setWeb3Balance] = useState<number | null>(null);
  const [web3Step, setWeb3Step] = useState(0);
  const [web3Account, setWeb3Account] = useState("");

  const walletProviderRef = useRef<any>(null);
  const walletAccountsChangedRef = useRef<any>(null);
  const player1Ref = useRef<HTMLDivElement>(null);
  const player2Ref = useRef<HTMLDivElement>(null);

  // Persist demo state
  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem(
        "avax-gods-demo-v1",
        JSON.stringify(demoState),
      );
    }
  }, [demoState]);

  // Load saved battleground
  useEffect(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("battleground");
      if (saved) setBattleGround(saved);
    }
  }, []);

  // Auto-dismiss alert
  useEffect(() => {
    if (showAlert.status) {
      const timer = setTimeout(() => {
        setShowAlert({ status: false, type: "info", message: "" });
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, [showAlert]);

  const activeBattle =
    demoState.battles.find((b) => b.id === demoState.activeBattleId) || null;

  const gameData = {
    player: demoState.player,
    players: demoState.player ? [demoState.player] : [],
    pendingBattles: demoState.battles.filter((b) => b.battleStatus === 0),
    activeBattle,
  };

  // Wallet connection
  const connectWallet = useCallback(
    async (provider: any = (window as any).ethereum): Promise<string | null> => {
      if (typeof window === "undefined" || !provider?.request) {
        setShowAlert({
          status: true,
          type: "failure",
          message: "No crypto wallet detected. Install MetaMask or Core Wallet.",
        });
        return null;
      }

      try {
        const accounts = await provider.request({
          method: "eth_requestAccounts",
        });
        if (!accounts?.[0]) throw new Error("No account returned");

        const previousProvider = walletProviderRef.current;
        const previousHandler = walletAccountsChangedRef.current;
        if (previousProvider && previousHandler) {
          previousProvider.removeListener?.("accountsChanged", previousHandler);
        }

        const handleAccountsChanged = (updatedAccounts: string[]) => {
          if (Array.isArray(updatedAccounts) && updatedAccounts[0]) {
            setWalletAddress(updatedAccounts[0]);
            setIsWalletConnected(true);
          } else {
            setWalletAddress(PLAYER_ADDRESS);
            setIsWalletConnected(false);
          }
        };
        provider.on?.("accountsChanged", handleAccountsChanged);
        walletProviderRef.current = provider;
        walletAccountsChangedRef.current = handleAccountsChanged;
        setWalletAddress(accounts[0]);
        setIsWalletConnected(true);
        setShowAlert({
          status: true,
          type: "success",
          message: `Wallet connected: ${accounts[0].slice(0, 6)}...${accounts[0].slice(-4)}`,
        });
        return accounts[0];
      } catch (error: any) {
        setShowAlert({
          status: true,
          type: "failure",
          message:
            error?.code === 4001
              ? "Wallet connection request was cancelled."
              : "Unable to connect your wallet.",
        });
        return null;
      }
    },
    [],
  );

  const disconnectWallet = useCallback(() => {
    if (walletProviderRef.current && walletAccountsChangedRef.current) {
      walletProviderRef.current.removeListener?.(
        "accountsChanged",
        walletAccountsChangedRef.current,
      );
    }
    walletProviderRef.current = null;
    walletAccountsChangedRef.current = null;
    setWalletAddress(PLAYER_ADDRESS);
    setIsWalletConnected(false);
  }, []);

  const updateCurrentWalletAddress = connectWallet;

  const fetchWeb3Params = useCallback(async (): Promise<GetParamsResponse> => {
    const res = await GetParams();
    setWeb3Balance(res.balance);
    setWeb3Step(res.step);
    setWeb3Account(res.account);
    return res;
  }, []);

  const switchNetwork = useCallback(async (): Promise<void> => {
    await SwitchNetwork();
  }, []);

  // Register player
  const registerPlayer = useCallback(
    (name: string, characterId: CharacterId): boolean => {
      const trimmedName = name.trim();
      if (!trimmedName) return false;

      setDemoState((current) => ({
        ...current,
        player: current.player
          ? { ...current.player, playerName: trimmedName, characterId }
          : createPlayer(walletAddress, trimmedName, characterId),
      }));
      return true;
    },
    [walletAddress],
  );

  const createPlayer = (address: string, name: string, characterId: CharacterId): Player => {
    const attackStrength = rollAttack();
    return {
      playerAddress: address,
      playerName: name,
      characterId,
      health: 25,
      maxHealth: 25,
      mana: 10,
      maxMana: 10,
      attackBonus: 0,
      upgradePoints: 0,
      attackStrength,
      defenseStrength: 10 - attackStrength,
    };
  };

  // Create battle
  const createBattle = useCallback(
    (name?: string): Battle | null => {
      if (!demoState.player) return null;

      const arenaTier =
        1 + demoState.battles.filter((b) => b.winner === PLAYER_ADDRESS).length;
      const tierBonus = arenaTier - 1;
      const trimmedName = name?.trim() || `Arena ${arenaTier}`;
      const player = {
        ...demoState.player,
        health: demoState.player.maxHealth,
        mana: demoState.player.maxMana,
      };
      const opponentStats = createPlayer(
        OPPONENT_ADDRESS,
        "Arena Guardian",
        randomCharacterId() as CharacterId,
      );
      const easyAttack = Math.ceil(rollAttack() / 3);
      const easyDefense = Math.ceil(rollAttack() / 3);
      const opponent = {
        ...opponentStats,
        playerName: `Arena Guardian · Tier ${arenaTier}`,
        health: 18 + tierBonus * 10,
        maxHealth: 18 + tierBonus * 10,
        attackStrength: easyAttack + Math.min(12, tierBonus * 2),
        defenseStrength: easyDefense + Math.min(8, tierBonus),
      };
      const id = `${Date.now()}-${Math.floor(Math.random() * 100000)}`;
      const battle: Battle = {
        id,
        name: trimmedName,
        tier: arenaTier,
        battleStatus: 1,
        players: [PLAYER_ADDRESS, OPPONENT_ADDRESS],
        round: 1,
        moves: [0, 0],
        winner: null,
        lastResult: `Arena tier ${arenaTier}. The guardian is ready. Choose your move.`,
        opponent,
        pendingAction: null,
      };

      setDemoState((current) => ({
        ...current,
        player,
        battles: [...current.battles, battle],
        activeBattleId: id,
      }));
      return battle;
    },
    [demoState],
  );

  // Make a move
  const makeMove = useCallback(
    (abilityId: string) => {
      if (!activeBattle || activeBattle.battleStatus !== 1 || !demoState.player)
        return;
      if (activeBattle.pendingAction) return;

      const ability = getCharacterAbilities(demoState.player.characterId).find(
        (m) => m.id === abilityId,
      );
      if (!ability || demoState.player.mana < ability.cost) {
        setShowAlert({
          status: true,
          type: "failure",
          message: "Not enough mana for that ability.",
        });
        return;
      }

      const affordableMoves = getCharacterAbilities(
        activeBattle.opponent.characterId,
      ).filter((m) => m.cost <= activeBattle.opponent.mana);
      const opponentAbility =
        affordableMoves[Math.floor(Math.random() * affordableMoves.length)] ||
        getCharacterAbilities(activeBattle.opponent.characterId)[2];

      const updatedBattle = {
        ...activeBattle,
        pendingAction: {
          id: `${Date.now()}-${Math.random()}`,
          abilityId,
          opponentAbilityId: opponentAbility.id,
          phase: "windup",
        } as PendingAction,
        lastResult: `You chose ${ability.name}. The Arena Guardian is preparing its response...`,
      };

      setDemoState((current) => ({
        ...current,
        battles: current.battles.map((b) =>
          b.id === updatedBattle.id ? updatedBattle : b,
        ),
      }));
    },
    [activeBattle, demoState],
  );

  // Resolve pending action (opponent turn + damage)
  useEffect(() => {
    if (!activeBattle?.pendingAction) return undefined;

    const { id: pendingId, phase, abilityId, opponentAbilityId } =
      activeBattle.pendingAction;

    if (phase === "windup") {
      const timer = setTimeout(() => {
        const opponentAbility = getCharacterAbilities(
          activeBattle.opponent.characterId,
        ).find((m) => m.id === opponentAbilityId);

        setDemoState((current) => {
          const currentBattle = current.battles.find(
            (b) => b.id === activeBattle?.id,
          );
          if (!currentBattle || currentBattle.pendingAction?.id !== pendingId)
            return current;

          const updatedBattle = {
            ...currentBattle,
            pendingAction: {
              ...currentBattle.pendingAction,
              phase: "opponent-action",
            } as PendingAction,
            lastResult: `${activeBattle.opponent.playerName} uses ${opponentAbility?.name}!`,
          };

          return {
            ...current,
            battles: current.battles.map((b) =>
              b.id === updatedBattle.id ? updatedBattle : b,
            ),
          };
        });
      }, 350);

      return () => clearTimeout(timer);
    }

    const timer = setTimeout(() => {
      if (!demoState.player) return;
      const playerAbility = getCharacterAbilities(
        demoState.player.characterId,
      ).find((m) => m.id === abilityId);
      const opponentAbility = getCharacterAbilities(
        activeBattle.opponent.characterId,
      ).find((m) => m.id === opponentAbilityId);
      if (!playerAbility || !opponentAbility) return;

      const exchange = resolveAbilityExchange(
        demoState.player,
        activeBattle.opponent,
        playerAbility,
        opponentAbility,
      );
      const winner =
        exchange.winner === "player"
          ? PLAYER_ADDRESS
          : exchange.winner === "opponent"
            ? OPPONENT_ADDRESS
            : exchange.winner;
      const result = exchange.winner
        ? exchange.winner === "draw"
          ? `You used ${playerAbility.name}; ${activeBattle.opponent.playerName} used ${opponentAbility.name}. Both fighters fall. The match is a draw.`
          : `You used ${playerAbility.name} for ${exchange.damageToOpponent} damage. ${activeBattle.opponent.playerName} used ${opponentAbility.name} for ${exchange.damageToPlayer} damage. ${exchange.winner === "player" ? "You win!" : `${activeBattle.opponent.playerName} wins!`}`
        : `You used ${playerAbility.name} for ${exchange.damageToOpponent} damage. ${activeBattle.opponent.playerName} used ${opponentAbility.name} for ${exchange.damageToPlayer} damage.`;

      const updatedBattle = {
        ...activeBattle,
        battleStatus: winner ? 2 : 1,
        round: activeBattle.round + (winner ? 0 : 1),
        moves: [playerAbility.id, opponentAbility.id],
        winner,
        opponent: exchange.opponent,
        pendingAction: null,
        lastResult: result,
      };

      setDemoState((current) => {
        const currentBattle = current.battles.find((b) => b.id === activeBattle?.id);
        if (!currentBattle || currentBattle.pendingAction?.id !== pendingId)
          return current;

        return {
          ...current,
          player:
            exchange.winner === "player"
              ? {
                  ...exchange.player,
                  upgradePoints: (exchange.player.upgradePoints || 0) + 3,
                }
              : exchange.player,
          battles: current.battles.map((b) =>
            b.id === updatedBattle.id ? updatedBattle : b,
          ),
        };
      });

      setShowAlert({
        status: true,
        type: winner === PLAYER_ADDRESS ? "success" : winner ? "failure" : "info",
        message: result,
      });
    }, 900);

    return () => clearTimeout(timer);
  }, [
    activeBattle?.id,
    activeBattle?.pendingAction?.id,
    activeBattle?.pendingAction?.phase,
    demoState.player,
  ]);

  // Upgrade player
  const upgradePlayer = useCallback(
    (upgradeType: "health" | "mana" | "attack") => {
      setDemoState((current) => {
        const player = current.player;
        if (!player || player.upgradePoints < 1) return current;

        let upgradedPlayer: Player;
        if (upgradeType === "health" && player.maxHealth < 100) {
          const maxHealth = Math.min(100, player.maxHealth + 5);
          upgradedPlayer = {
            ...player,
            maxHealth,
            health: Math.min(maxHealth, player.health + 5),
          };
        } else if (upgradeType === "mana" && player.maxMana < 40) {
          const maxMana = Math.min(40, player.maxMana + 3);
          upgradedPlayer = {
            ...player,
            maxMana,
            mana: Math.min(maxMana, player.mana + 3),
          };
        } else if (upgradeType === "attack" && player.attackBonus < 12) {
          upgradedPlayer = { ...player, attackBonus: player.attackBonus + 1 };
        } else {
          return current;
        }

        return {
          ...current,
          player: { ...upgradedPlayer, upgradePoints: player.upgradePoints - 1 },
        };
      });
    },
    [],
  );

  // Quit battle
  const quitBattle = useCallback(() => {
    if (!activeBattle || activeBattle.battleStatus !== 1) return;

    const updatedBattle = {
      ...activeBattle,
      battleStatus: 2,
      winner: OPPONENT_ADDRESS,
      lastResult: "You left the battle. The Arena Guardian wins.",
    };

    setDemoState((current) => ({
      ...current,
      battles: current.battles.map((b) =>
        b.id === updatedBattle.id ? updatedBattle : b,
      ),
    }));
    setShowAlert({
      status: true,
      type: "info",
      message: updatedBattle.lastResult,
    });
  }, [activeBattle]);

  const value: GlobalContextValue = {
    player1Ref,
    player2Ref,
    battleGround,
    setBattleGround,
    gameData,
    walletAddress,
    isWalletConnected,
    connectWallet,
    disconnectWallet,
    updateCurrentWalletAddress,
    web3Balance,
    web3Step,
    web3Account,
    fetchWeb3Params,
    switchNetwork,
    registerPlayer,
    createBattle,
    makeMove,
    quitBattle,
    upgradePlayer,
    showAlert,
    setShowAlert,
    battleName,
    setBattleName,
  };

  return (
    <GlobalContext.Provider value={value}>{children}</GlobalContext.Provider>
  );
}

export const useGlobalContext = (): GlobalContextValue => {
  const ctx = useContext(GlobalContext);
  if (!ctx) {
    throw new Error("useGlobalContext must be used within a GameContextProvider");
  }
  return ctx;
};

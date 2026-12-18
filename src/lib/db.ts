import { kv } from "@vercel/kv";
import type { Player, Battle } from "@/types";

const USE_KV = !!(
  process.env.KV_REST_API_URL &&
  process.env.KV_REST_API_TOKEN
);

const LS_PLAYER_KEY = "avax-gods-player";
const LS_BATTLES_KEY = "avax-gods-battles";
const LS_ACTIVE_BATTLE_KEY = "avax-gods-active-battle-id";

export const db = {
  // Player
  async getPlayer(): Promise<Player | null> {
    if (USE_KV) {
      try {
        const data = await kv.get<Player>(`player:${process.env.KV_NAMESPACE || "default"}`);
        return data || null;
      } catch {
        return null;
      }
    }
    try {
      const raw = localStorage.getItem(LS_PLAYER_KEY);
      return raw ? (JSON.parse(raw) as Player) : null;
    } catch {
      return null;
    }
  },

  async savePlayer(player: Player): Promise<void> {
    if (USE_KV) {
      try {
        await kv.set(`player:${process.env.KV_NAMESPACE || "default"}`, player);
        return;
      } catch {
        // fallthrough to localStorage
      }
    }
    localStorage.setItem(LS_PLAYER_KEY, JSON.stringify(player));
  },

  // Battles
  async getBattles(): Promise<Battle[]> {
    if (USE_KV) {
      try {
        const data = await kv.get<Battle[]>(`battles:${process.env.KV_NAMESPACE || "default"}`);
        return data || [];
      } catch {
        return [];
      }
    }
    try {
      const raw = localStorage.getItem(LS_BATTLES_KEY);
      return raw ? (JSON.parse(raw) as Battle[]) : [];
    } catch {
      return [];
    }
  },

  async saveBattles(battles: Battle[]): Promise<void> {
    if (USE_KV) {
      try {
        await kv.set(`battles:${process.env.KV_NAMESPACE || "default"}`, battles);
        return;
      } catch {
        // fallthrough
      }
    }
    localStorage.setItem(LS_BATTLES_KEY, JSON.stringify(battles));
  },

  // Active battle
  async getActiveBattleId(): Promise<string | null> {
    if (USE_KV) {
      try {
        return (await kv.get<string>(
          `activeBattle:${process.env.KV_NAMESPACE || "default"}`,
        )) || null;
      } catch {
        return null;
      }
    }
    return localStorage.getItem(LS_ACTIVE_BATTLE_KEY);
  },

  async setActiveBattleId(id: string | null): Promise<void> {
    if (USE_KV) {
      try {
        if (id) {
          await kv.set(`activeBattle:${process.env.KV_NAMESPACE || "default"}`, id);
        } else {
          await kv.del(`activeBattle:${process.env.KV_NAMESPACE || "default"}`);
        }
        return;
      } catch {
        // fallthrough
      }
    }
    if (id) {
      localStorage.setItem(LS_ACTIVE_BATTLE_KEY, id);
    } else {
      localStorage.removeItem(LS_ACTIVE_BATTLE_KEY);
    }
  },
};

export { USE_KV };

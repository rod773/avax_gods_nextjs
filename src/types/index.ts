export type CharacterId =
  | "ace"
  | "bakezori"
  | "black-solus"
  | "calligrapher"
  | "chakri-avatar"
  | "coalfist"
  | "desolator"
  | "dusk-rigger"
  | "flamewreath"
  | "furiosa"
  | "geomancer"
  | "gore-horn"
  | "heartseeker"
  | "jade-monk"
  | "kaido-expert"
  | "katara"
  | "ki-beholder"
  | "kindling"
  | "lantern-fox"
  | "mizuchi"
  | "orizuru"
  | "scarlet-viper"
  | "storm-kage"
  | "suzumebachi"
  | "tusk-boar"
  | "twilight-fox"
  | "void-talon"
  | "whiplash"
  | "widowmaker"
  | "xho";

export interface Character {
  id: CharacterId;
  name: string;
  image: string;
}

export interface Ability {
  id: string;
  name: string;
  cost: number;
  description: string;
  type?: "burst" | "drain" | "mend" | "aegis" | "overdrive";
}

export interface Player {
  playerAddress: string;
  playerName: string;
  characterId: CharacterId;
  health: number;
  maxHealth: number;
  mana: number;
  maxMana: number;
  attackBonus: number;
  upgradePoints: number;
  attackStrength: number;
  defenseStrength: number;
}

export interface Opponent {
  playerAddress: string;
  playerName: string;
  characterId: CharacterId;
  health: number;
  maxHealth: number;
  mana: number;
  maxMana: number;
  attackBonus: number;
  upgradePoints: number;
  attackStrength: number;
  defenseStrength: number;
}

export interface Battle {
  id: string;
  name: string;
  tier: number;
  battleStatus: number; // 0 = pending, 1 = active, 2 = finished
  players: string[];
  round: number;
  moves: (string | number)[];
  winner: string | null;
  lastResult: string;
  opponent: Opponent;
  pendingAction: PendingAction | null;
}

export interface PendingAction {
  id: string;
  abilityId: string;
  opponentAbilityId: string;
  phase: "windup" | "opponent-action";
}

export interface Battleground {
  id: string;
  name: string;
  image: string;
}

export type AlertType = "info" | "success" | "failure";

export interface AlertState {
  status: boolean;
  type: AlertType;
  message: string;
}

export interface GetParamsResponse {
  isError: boolean;
  message: string;
  step: number;
  balance: number;
  account: string;
}

export interface GameData {
  player: Player | null;
  players: Player[];
  pendingBattles: Battle[];
  activeBattle: Battle | null;
}

export interface GlobalContextValue {
  player1Ref: React.RefObject<HTMLDivElement | null>;
  player2Ref: React.RefObject<HTMLDivElement | null>;
  battleGround: string;
  setBattleGround: (id: string) => void;
  gameData: GameData;
  walletAddress: string;
  isWalletConnected: boolean;
  connectWallet: (provider?: any) => Promise<string | null>;
  disconnectWallet: () => void;
  updateCurrentWalletAddress: (provider?: any) => Promise<string | null>;
  web3Balance: number | null;
  web3Step: number;
  web3Account: string;
  fetchWeb3Params: () => Promise<GetParamsResponse>;
  switchNetwork: () => Promise<void>;
  registerPlayer: (name: string, characterId: CharacterId) => boolean;
  createBattle: (name?: string) => Battle | null;
  makeMove: (abilityId: string) => void;
  quitBattle: () => void;
  upgradePlayer: (upgradeType: "health" | "mana" | "attack") => void;
  showAlert: AlertState;
  setShowAlert: (alert: AlertState) => void;
  battleName: string;
  setBattleName: (name: string) => void;
}

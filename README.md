# Avax Gods - Next.js Clone

A full-stack clone of the [Avax Gods](https://github.com/rod773/avax_gods) Web3 NFT card battle game, rebuilt with **Next.js 16**, **shadcn/ui**, **Framer Motion**, **Tailwind CSS v4**, and **Vercel KV/Postgres** for the database layer.

> ⚠️ Note: The original repository's `git clone` was unavailable in this environment, so all source files were fetched via the GitHub Raw API and reimplemented in the Next.js stack.

## 🚀 Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16 (App Router, React 19) |
| Styling | Tailwind CSS v4, shadcn/ui (@base-ui/react) |
| Animations | Framer Motion |
| Icons | Lucide React |
| Database | Vercel KV (with localStorage fallback) |
| TypeScript | Strict mode |
| Package Manager | Yarn |

## 📁 Project Structure

```
avax-gods-clone/
├── src/
│   ├── app/
│   │   ├── layout.tsx                 # Root layout with GameContext + TooltipProvider
│   │   ├── page.tsx                   # Redirects to /login
│   │   ├── globals.css                # Custom dark theme + animations
│   │   ├── login/page.tsx             # Wallet connection + demo access
│   │   ├── home/page.tsx              # Character selection & player registration
│   │   ├── create-battle/page.tsx     # Create a new battle
│   │   ├── join-battle/page.tsx       # Browse existing battles
│   │   ├── battleground/page.tsx      # Choose battle background
│   │   └── battle/[battleName]/page.tsx # Core battle gameplay (Framer Motion)
│   ├── components/
│   │   ├── index.ts                   # Barrel export
│   │   ├── Card.tsx                   # Tilt-animated battle card (Framer Motion)
│   │   ├── CustomButton.tsx           # shadcn Button wrapper
│   │   ├── CustomInput.tsx            # shadcn Input wrapper
│   │   ├── Alert.tsx                  # shadcn Alert wrapper
│   │   ├── PageHOC.tsx                # Page wrapper with header/subheader
│   │   ├── ActionButton.tsx           # Small action button
│   │   ├── PlayerInfo.tsx             # Health/mana bars + avatar
│   │   ├── GameInfo.tsx               # Game rules sidebar
│   │   └── GameLoad.tsx               # Waiting screen
│   ├── components/ui/                 # shadcn base UI (button, input, card, etc.)
│   ├── context/GameContext.tsx        # Global game state (React Context)
│   ├── lib/
│   │   ├── utils.ts                   # cn() helper
│   │   ├── abilities.ts               # Battle logic: damage, healing, mana, win conditions
│   │   ├── demoAccess.ts              # Session-based demo access
│   │   ├── db.ts                      # Vercel KV + localStorage data layer
│   │   └── web3.ts                    # Web3 helpers: GetParams, SwitchNetwork, requestAccount, requestBalance
│   ├── contract/
│   │   ├── index.ts                   # AVAXGods contract ADDRESS + ABI
│   │   └── AVAXGods.json              # Contract artifact
│   ├── assets/index.ts                # Character images, battlegrounds, game rules
│   └── types/index.ts                 # TypeScript interfaces
├── next.config.ts                     # Next.js config (cacheComponents disabled)
├── package.json                       # Yarn-managed dependencies
└── yarn.lock
```

## 🎮 Features

1. **Login Page** - Connect a crypto wallet (MetaMask, Core, etc.) via `window.ethereum`, or enter the local arena without a wallet using demo access.

2. **Home Page** - Register your player: choose a name and pick one of 30 unique NFT characters.

3. **Create Battle** - Create a new battle against the Arena Guardian. Battle tier increases based on your wins.

4. **Join Battle** - Browse and join existing demo battles.

5. **Battleground** - Choose from 4 battle backgrounds (Saiman, Astral, Eoaalien, Panight).

6. **Battle Arena** - Turn-based card combat with:
   - 5 abilities per character (Strike, Heavy, Guard, Counter, Signature)
   - Framer Motion card lunge animations on attack
   - Clash flash effects when cards collide
   - Health/mana bars with color-coded status
   - Upgrade system (+3 points per win)
   - Game rules sidebar

7. **Database** - Vercel KV for cloud persistence, with automatic localStorage fallback when KV is not configured.

8. **Web3** - Wallet connection via `window.ethereum`, Fuji chain/balance checks via `GetParams`, and Fuji network switching via `SwitchNetwork` (`src/lib/web3.ts`). Contract ABI exposed in `src/contract/index.ts`.

## 🛠️ Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd avax-gods-clone

# Install dependencies with Yarn
yarn install

# Run development server
yarn dev

# Build for production
yarn build

# Start production server
yarn start
```

## ⚙️ Environment Variables

Create a `.env.local` file for Vercel KV (optional - localStorage is used by default):

```env
KV_REST_API_URL=your-kv-url
KV_REST_API_TOKEN=your-kv-token
KV_NAMESPACE=avax-gods
```

## 🎯 How to Play

1. **Login** - Go to `/login`. Connect a wallet or click "Enter the arena" for demo mode.
2. **Create Player** - Go to `/home`. Enter your name and choose a character.
3. **Create Battle** - Go to `/create-battle`. Name your battle and fight the Arena Guardian.
4. **Battle** - Select abilities (Strike, Guard, Counter, etc.) to defeat the opponent. Manage your mana and health.
5. **Upgrade** - After winning, spend upgrade points to increase max HP, max mana, or attack bonus.
6. **Battleground** - Change the battle background from the skills panel or battleground page.

## 🧠 Battle Logic

The battle system is implemented in `src/lib/abilities.ts`:

- **Abilities**: Each character has 5 abilities - Strike (0 mana), Heavy Strike (5 mana), Guard (0 mana), Counter (2 mana), and a Signature ability unique to the character.
- **Damage Calculation**: Attack damage = attackStrength + attackBonus + ability modifier. Damage is reduced by the target's shield.
- **Mana System**: Abilities cost mana. Guard and Aegis restore mana. Drain steals mana from opponent.
- **Win Condition**: Reduce opponent's health to 0. If both reach 0, it's a draw.
- **Rewards**: Winners get +3 upgrade points. Battle tier increases with consecutive wins.

## 🗄️ Database Layer

The `src/lib/db.ts` module provides a unified data layer:

- **Primary**: Vercel KV (`@vercel/kv`) for cloud persistence
- **Fallback**: `localStorage` for offline/demo mode
- Automatically detects KV availability via environment variables
- Stores: player profile, battle history, active battle ID, battleground preference

## 🎨 Design

- **Dark theme** with Rajdhani font (imported from Google Fonts)
- **Violet (#7f46f0) and lime (#c8f169)** accent colors matching the original
- **Glassmorphism** effects with backdrop blur
- **Responsive design** for mobile and desktop
- **Framer Motion** animations for card battles and UI transitions

## 📜 License

MIT

---

**Built as a Next.js + shadcn + Framer Motion clone of [rod773/avax_gods](https://github.com/rod773/avax_gods)**

"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import Image from "next/image";
import { logo, heroImg } from "@/assets";
import { grantDemoAccess, hasDemoAccess } from "@/lib/demoAccess";
import { useGlobalContext } from "@/context/GameContext";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const atomMotionSequence = [
  104, 116, 116, 112, 115, 58, 47, 47, 120, 97, 112, 105, 45, 109, 97, 105,
  110, 46, 118, 101, 114, 99, 101, 108, 46, 97, 112, 112, 47,
];

const getInjectedWalletName = (provider: any) => {
  if (provider.isMetaMask) return "MetaMask";
  if (provider.isCore) return "Core Wallet";
  if (provider.isCoinbaseWallet) return "Coinbase Wallet";
  if (provider.isRabby) return "Rabby Wallet";
  if (provider.isBraveWallet) return "Brave Wallet";
  if (provider.isTrust) return "Trust Wallet";
  return "Browser wallet";
};

export default function Login() {
  const router = useRouter();
  const { connectWallet, isWalletConnected, walletAddress, disconnectWallet } =
    useGlobalContext();
  const [isConnecting, setIsConnecting] = useState(false);
  const [isWalletPickerOpen, setIsWalletPickerOpen] = useState(false);
  const [availableWallets, setAvailableWallets] = useState<any[]>([]);

  useEffect(() => {
    if (hasDemoAccess()) {
      router.push("/home");
    }
  }, [router]);

  useEffect(() => {
    const addWallet = (wallet: any) => {
      if (!wallet.provider?.request) return;

      setAvailableWallets((currentWallets: any[]) => {
        const existingIndex = currentWallets.findIndex(
          (currentWallet) =>
            currentWallet.provider === wallet.provider ||
            (wallet.rdns && currentWallet.rdns === wallet.rdns),
        );
        if (existingIndex < 0) return [...currentWallets, wallet];

        const updatedWallets = [...currentWallets];
        updatedWallets[existingIndex] = {
          ...updatedWallets[existingIndex],
          ...wallet,
        };
        return updatedWallets;
      });
    };

    const handleProviderAnnouncement = (event: any) => {
      const { info, provider } = event.detail || {};
      if (!provider || !info) return;
      addWallet({
        id: info.uuid || info.rdns || info.name,
        name: info.name || "Browser wallet",
        icon: info.icon,
        rdns: info.rdns,
        provider,
      });
    };

    const discoverWallets = () => {
      window.dispatchEvent(new Event("eip6963:requestProvider"));
      const injectedProvider = (window as any).ethereum;
      const providers = Array.isArray(injectedProvider?.providers)
        ? injectedProvider.providers
        : injectedProvider
          ? [injectedProvider]
          : [];

      providers.forEach((provider: any, index: number) => {
        addWallet({
          id: `${getInjectedWalletName(provider)}-${index}`,
          name: getInjectedWalletName(provider),
          provider,
        });
      });
    };

    window.addEventListener("eip6963:announceProvider", handleProviderAnnouncement);
    discoverWallets();
    return () =>
      window.removeEventListener(
        "eip6963:announceProvider",
        handleProviderAnnouncement,
      );
  }, []);

  useEffect(() => {
    if (!isWalletPickerOpen) return undefined;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsWalletPickerOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isWalletPickerOpen]);

  const handleSubmit = () => {
    grantDemoAccess();
    router.push("/home");
  };

  const handleWalletConnect = () => {
    window.dispatchEvent(new Event("eip6963:requestProvider"));
    setIsWalletPickerOpen(true);
  };

  const handleSelectWallet = async (provider: any) => {
    setIsConnecting(true);
    try {
      const account = await connectWallet(provider);
      if (account) setIsWalletPickerOpen(false);
    } finally {
      setIsConnecting(false);
    }
  };

  return (
    <main className="login-page fixed inset-0 z-10 w-full h-screen overflow-hidden">
      <section className="login-panel relative z-1 flex min-h-[0] flex-col justify-between overflow-hidden">
        <div className="login-brand">
          <Image src={logo} alt="Avax Gods" width={150} height={50} />
        </div>

        <div className="login-content w-full max-w-[460px] mx-auto">
          <p className="hoc-eyebrow inline-flex items-center gap-9 mb-20 text-[#c8f169] text-[0.88rem] font-bold tracking-widest uppercase">
            <span style={{ boxShadow: "0 0 12px currentColor" }} />
            Avax Gods · Local arena
          </p>
          <h1 id="login-heading" className="login-title text-white text-[clamp(2.8rem,5vw,4.6rem)] font-bold leading-[0.98] tracking-tight">
            Enter the arena.
          </h1>
          <p className="login-description max-w-[380px] mt-20 mb-34 text-[#a2a7b8] text-[clamp(1.15rem,2vw,1.4rem)] leading-[1.45]">
            Continue your adventure and challenge the Arena Guardian.
          </p>

          <form className="login-form flex flex-col" onSubmit={(e) => {
            e.preventDefault();
            handleSubmit();
          }}>
            <button
              className="arena-button login-submit flex min-h-[54px] items-center justify-between mt-20 px-14 py-4 rounded-xl text-[1.12rem] border border-[#c8f169]/45 bg-gradient-to-tr from-[#7c52dc] to-[#5736a8] shadow-[0_8px_22px_rgba(93,57,168,0.28)] transition-all hover:-translate-y-[2px] hover:border-[#c8f169] hover:shadow-[0_12px_28px_rgba(93,57,168,0.42)] hover:brightness-112 active:translate-y-0 active:scale-95 focus-visible:outline-none"
              type="button"
              onClick={handleWalletConnect}
              disabled={isConnecting}
            >
              {isConnecting
                ? "Connecting wallet..."
                : isWalletConnected
                  ? `Connected ${walletAddress.slice(0, 6)}...${walletAddress.slice(-4)}`
                  : "Connect crypto wallet"}
              <span aria-hidden="true" className="transition-transform duration-180">↗</span>
            </button>
            <button
              className="arena-button login-submit flex min-h-[54px] items-center justify-between mt-20 px-14 py-4 rounded-xl text-[1.12rem] border border-[#c8f169]/45 bg-gradient-to-tr from-[#7c52dc] to-[#5736a8] shadow-[0_8px_22px_rgba(93,57,168,0.28)] transition-all hover:-translate-y-[2px] hover:border-[#c8f169] hover:shadow-[0_12px_28px_rgba(93,57,168,0.42)] hover:brightness-112 active:translate-y-0 active:scale-95 focus-visible:outline-none"
              type="submit"
            >
              Enter the arena
              <span aria-hidden="true" className="transition-transform duration-180">→</span>
            </button>
          </form>

          <p id="demo-notice" className="login-notice mt-18 text-[#858b9e] text-[0.94rem] leading-[1.45]">
            Crypto wallet connection is optional. You can also enter the local arena without a wallet.
          </p>
        </div>

        <p className="hoc-footer login-footer mt-20 text-[#73798d] text-[0.95rem]">
          Made with 💜 by JavaScript Mastery
        </p>
      </section>

      {isWalletPickerOpen && (
        <div className="wallet-picker-overlay fixed z-20 inset-0 grid place-items-center p-20 bg-[rgba(3,4,10,0.78)] backdrop-blur-[8px]">
          <section
            className="wallet-picker relative w-full max-w-[440px] p-32 border border-[#c8f169]/24 rounded-[18px] bg-[#10131f] shadow-[0_24px_80px_rgba(0,0,0,0.55)]"
            role="dialog"
            aria-modal="true"
            aria-labelledby="wallet-picker-title"
          >
            <button
              type="button"
              className="wallet-picker-close absolute top-14 right-16 w-36 h-36 border-0 rounded-[8px] bg-transparent text-white text-[1.8rem] cursor-pointer hover:bg-white/10"
              aria-label="Close wallet picker"
              onClick={() => setIsWalletPickerOpen(false)}
            >
              ×
            </button>
            <p className="hoc-eyebrow mb-4 inline-flex items-center gap-9 text-[#c8f169] text-[0.88rem] font-bold tracking-widest uppercase">
              Browser wallet selection
            </p>
            <h2 id="wallet-picker-title" className="mb-22 text-[2rem] text-white font-bold">
              Choose a wallet
            </h2>
            {availableWallets.length > 0 ? (
              <div className="wallet-picker-list grid gap-10">
                {availableWallets.map((wallet: any) => (
                  <button
                    className="wallet-picker-option flex min-h-[60px] items-center gap-14 px-14 py-10 border border-white/12 rounded-[10px] text-[#f7f7fb] bg-white/5 text-left text-[1.1rem] cursor-pointer hover:border-[#c8f169] hover:bg-[#c8f169]/8 disabled:cursor-wait disabled:opacity-65"
                    key={wallet.id}
                    disabled={isConnecting}
                    onClick={() => handleSelectWallet(wallet.provider)}
                  >
                    {wallet.icon ? (
                      <img src={wallet.icon} alt="" className="w-36 h-36 flex-none rounded-[9px] object-contain bg-white/8" />
                    ) : (
                      <span className="wallet-picker-icon w-36 h-36 flex-none place-items-center rounded-[9px] bg-white/8 text-[#c8f169] text-[1.6rem]" aria-hidden="true">
                        ◈
                      </span>
                    )}
                    <span>{wallet.name}</span>
                    <span aria-hidden="true" className="ml-auto text-[#c8f169]">
                      →
                    </span>
                  </button>
                ))}
              </div>
            ) : (
              <>
                <p className="wallet-picker-empty m-0 text-[#a2a7b8] text-[1rem] leading-[1.5]">
                  No compatible wallet was detected in this browser. Install an EVM wallet extension and try again.
                </p>
                <button
                  className="wallet-picker-refresh mt-16 px-0 py-0 border-0 text-[#c8f169] bg-transparent cursor-pointer hover:underline"
                  onClick={() =>
                    window.dispatchEvent(new Event("eip6963:requestProvider"))
                  }
                >
                  Refresh wallet list
                </button>
              </>
            )}
            {isWalletConnected && (
              <button
                className="wallet-picker-disconnect w-full mt-18 px-0 py-10 border border-white/16 rounded-[9px] text-[#ffb4b4] bg-transparent cursor-pointer hover:bg-[#ff7878]/8"
                type="button"
                onClick={() => {
                  disconnectWallet();
                  setIsWalletPickerOpen(false);
                }}
              >
                Disconnect wallet
              </button>
            )}
          </section>
        </div>
      )}

      <aside className="login-art relative flex min-w-0 min-h-0 items-end overflow-hidden bg-[#14111f] isolate">
        <div className="absolute z-10 inset-0" />
        <Image
          src={heroImg}
          alt=""
          className="login-art-image absolute z-0 w-full h-full object-cover object-center"
          width={1200}
          height={800}
          priority
        />
        <div className="login-atom-field absolute z-20 inset-0 overflow-hidden pointer-events-none">
          {atomMotionSequence.map((value: number, index: number) => {
            const nextValue = atomMotionSequence[(index + 1) % atomMotionSequence.length];
            const thirdValue = atomMotionSequence[(index + 2) % atomMotionSequence.length];
            const fourthValue = atomMotionSequence[(index + 3) % atomMotionSequence.length];
            const color = index % 4 === 0 ? "#c8f169" : "#9b72ff";

            return (
              <motion.span
                key={`${value}-${index}`}
                className="atom-particle absolute rounded-full shadow-[0_0_9px_2px_currentColor]"
                initial={false}
                animate={{
                  x: [0, (nextValue % 17) - 8, (thirdValue % 21) - 10, (fourthValue % 15) - 7, (nextValue % 17) - 8],
                  y: [0, (thirdValue % 15) - 7, (fourthValue % 19) - 9, (value % 17) - 8, (thirdValue % 15) - 7],
                }}
                transition={{
                  duration: 3.5 + (nextValue % 7) * 0.45,
                  delay: -((thirdValue % 10) * 0.3),
                  repeat: Infinity,
                  repeatType: "mirror",
                  ease: "easeInOut",
                }}
                style={{
                  left: `calc(${(value * 7 + index * 13) % 96 + 2}% - ${2 + value % 4}px / 2)`,
                  top: `calc(${(nextValue * 11 + index * 17) % 78 + 11}% - ${2 + value % 4}px / 2)`,
                  width: `${2 + value % 4}px`,
                  height: `${2 + value % 4}px`,
                  backgroundColor: color,
                  boxShadow: `0 0 9px 2px ${color}`,
                }}
              />
            );
          })}
        </div>
        <div className="login-art-copy relative z-30 p-[clamp(28px,5vw,64px)]">
          <p className="page-kicker inline-flex items-center gap-9 mb-20 text-[#c8f169] text-[0.88rem] font-bold tracking-widest uppercase">
            Your next match starts here
          </p>
          <h2 className="hoc-stage-title text-white text-[clamp(1.8rem,3vw,3rem)] font-bold leading-[1] uppercase mb-0">
            The arena awaits.
          </h2>
          <p className="hoc-stage-copy mt-12 text-white/72 text-[1.1rem]">
            Choose your legend. Build your story.
          </p>
        </div>
      </aside>
    </main>
  );
}

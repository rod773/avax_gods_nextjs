const DEMO_ACCESS_KEY = "avax-gods-demo-access";

export const hasDemoAccess = () =>
  typeof window !== "undefined" && sessionStorage.getItem(DEMO_ACCESS_KEY) === "granted";

export const grantDemoAccess = () => {
  if (typeof window !== "undefined") {
    sessionStorage.setItem(DEMO_ACCESS_KEY, "granted");
  }
};

export const revokeDemoAccess = () => {
  if (typeof window !== "undefined") {
    sessionStorage.removeItem(DEMO_ACCESS_KEY);
  }
};

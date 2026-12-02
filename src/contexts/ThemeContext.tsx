"use client";

import { createContext, useContext, useState, ReactNode } from "react";

export type Theme = "gba" | "pro";

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
  showRealPhoto: boolean;
  toggleRealPhoto: () => void;
}

const ThemeContext = createContext<ThemeContextType>({
  theme: "gba",
  toggleTheme: () => {},
  showRealPhoto: false,
  toggleRealPhoto: () => {},
});

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>("gba");
  const [showRealPhoto, setShowRealPhoto] = useState(false);

  return (
    <ThemeContext.Provider
      value={{
        theme,
        toggleTheme: () => setTheme((t) => (t === "gba" ? "pro" : "gba")),
        showRealPhoto,
        toggleRealPhoto: () => setShowRealPhoto((prev) => !prev),
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}

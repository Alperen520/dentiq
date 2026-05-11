import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';

interface ThemeContextType {
  readonly isDark: boolean;
  readonly toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType>({
  isDark: false,
  toggleTheme: () => {},
});

export const useTheme = (): ThemeContextType => useContext(ThemeContext);

interface ThemeProviderProps {
  readonly children: ReactNode;
}

const PRIMEREACT_THEME_LINK_ID = 'primereact-theme';

function applyPrimeReactTheme(isDark: boolean) {
  const themeName = isDark ? 'lara-dark-teal' : 'lara-light-teal';
  const href = `/primereact-theme/${themeName}/theme.css`;

  let link = document.getElementById(PRIMEREACT_THEME_LINK_ID) as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement('link');
    link.id = PRIMEREACT_THEME_LINK_ID;
    link.rel = 'stylesheet';
    document.head.insertBefore(link, document.head.firstChild);
  }
  link.href = href;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      return localStorage.getItem('theme') === 'dark';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    const themeValue = isDark ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', themeValue);
    applyPrimeReactTheme(isDark);
    try {
      localStorage.setItem('theme', themeValue);
    } catch {
      // localStorage unavailable (private browsing, etc.)
    }
  }, [isDark]);

  const toggleTheme = useCallback(() => {
    setIsDark((prev) => !prev);
  }, []);

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

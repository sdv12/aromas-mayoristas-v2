'use client';

import {
  createContext,
  useContext,
  useEffect,
  useState,
} from 'react';

type Theme = 'light' | 'dark';

interface ThemeContextProps {
  theme: Theme;
  toggleTheme: () => void;
  isAutoMode: boolean;
}

const STORAGE_KEY = 'mayorista_theme';
const AUTO_MODE_KEY = 'mayorista_auto_mode';

const ThemeContext = createContext<ThemeContextProps | undefined>(undefined);

// Función para determinar el tema según la hora
const getThemeByTime = (): Theme => {
  const hour = new Date().getHours();
  // Dark mode entre 20:00 (8 PM) y 7:00 (7 AM)
  return (hour >= 20 || hour < 7) ? 'dark' : 'light';
};

export function ThemeProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [theme, setTheme] = useState<Theme>('light');
  const [isAutoMode, setIsAutoMode] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    
    // Verificar si el usuario tiene preferencia manual guardada
    const storedTheme = localStorage.getItem(STORAGE_KEY) as Theme;
    const storedAutoMode = localStorage.getItem(AUTO_MODE_KEY);
    
    if (storedAutoMode === 'false' && storedTheme) {
      // Usuario eligió manualmente un tema
      setIsAutoMode(false);
      setTheme(storedTheme);
      document.documentElement.setAttribute('data-theme', storedTheme);
    } else {
      // Modo automático según hora del día
      setIsAutoMode(true);
      const autoTheme = getThemeByTime();
      setTheme(autoTheme);
      document.documentElement.setAttribute('data-theme', autoTheme);
      localStorage.setItem(AUTO_MODE_KEY, 'true');
    }
  }, []);

  // Verificar cada minuto si cambió la hora y actualizar tema automático
  useEffect(() => {
    if (!mounted || !isAutoMode) return;

    const interval = setInterval(() => {
      const autoTheme = getThemeByTime();
      if (autoTheme !== theme) {
        setTheme(autoTheme);
        document.documentElement.setAttribute('data-theme', autoTheme);
      }
    }, 60000); // Verificar cada minuto

    return () => clearInterval(interval);
  }, [mounted, isAutoMode, theme]);

  const toggleTheme = () => {
    // Al hacer toggle manual, desactivar modo automático
    setIsAutoMode(false);
    localStorage.setItem(AUTO_MODE_KEY, 'false');
    
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem(STORAGE_KEY, newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  // Renderizar children incluso antes de mounted para evitar hydration mismatch
  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, isAutoMode }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }

  return context;
}

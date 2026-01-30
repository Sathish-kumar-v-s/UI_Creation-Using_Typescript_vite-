import { createContext, useContext, useState, ReactNode, useMemo, useCallback } from 'react';

interface PageVisibilityContextType {
  settings: {
    [key: string]: boolean;
  };
  updateSettings: (settings: Partial<PageVisibilityContextType['settings']>) => void;
}

const PageVisibilityContext = createContext<PageVisibilityContextType | undefined>(undefined);

export function PageVisibilityProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState({});

  const updateSettings = useCallback((newSettings: Partial<PageVisibilityContextType['settings']>) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
  }, []);

  const value = useMemo(() => ({ settings, updateSettings }), [settings, updateSettings]);

  return (
    <PageVisibilityContext.Provider value={value}>
      {children}
    </PageVisibilityContext.Provider>
  );
}

export function usePageVisibility() {
  const context = useContext(PageVisibilityContext);
  if (context === undefined) {
    throw new Error('usePageVisibility must be used within a PageVisibilityProvider');
  }
  return context;
}


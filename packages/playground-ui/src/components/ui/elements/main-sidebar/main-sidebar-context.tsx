import React from 'react';

const SIDEBAR_COOKIE_NAME = 'sidebar:state';

export type SidebarState = 'default' | 'collapsed';

type MainSidebarContext = {
  state: SidebarState;
  toggleSidebar: () => void;
};

const MainSidebarContext = React.createContext<MainSidebarContext | null>(null);

export function useMainSidebar() {
  const context = React.useContext(MainSidebarContext);
  if (!context) {
    throw new Error('useMainSidebar must be used within a MainSidebarProvider.');
  }

  return context;
}

export function MainSidebarProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = React.useState<'default' | 'collapsed'>('default');

  const toggleSidebar = React.useCallback(() => {
    setState(prevState => (prevState === 'default' ? 'collapsed' : 'default'));
  }, []);

  const contextValue = React.useMemo<MainSidebarContext>(
    () => ({
      state,

      toggleSidebar,
    }),
    [state, toggleSidebar],
  );

  return <MainSidebarContext.Provider value={contextValue}>{children}</MainSidebarContext.Provider>;
}

import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useState,
} from "react";

type LeftSidebarContextValue = {
  isOpen: boolean;
  toggle: () => void;
  open: () => void;
  close: () => void;
};

const LeftSidebarContext = createContext<LeftSidebarContextValue | undefined>(
  undefined
);

type LeftSidebarProviderProps = {
  children?: ReactNode;
};

export const LeftSidebarProvider = ({
  children,
}: LeftSidebarProviderProps) => {
  const [isOpen, setIsOpen] = useState(true);

  const toggle = useCallback(() => {
    setIsOpen((prev) => !prev);
  }, []);

  const open = useCallback(() => {
    setIsOpen(true);
  }, []);

  const close = useCallback(() => {
    setIsOpen(false);
  }, []);

  const value: LeftSidebarContextValue = {
    isOpen,
    toggle,
    open,
    close,
  };

  return (
    <LeftSidebarContext.Provider value={value}>
      {children}
    </LeftSidebarContext.Provider>
  );
};

export const useLeftSidebar = () => {
  const context = useContext(LeftSidebarContext);
  if (!context) {
    throw new Error(
      "useLeftSidebar must be used within a LeftSidebarProvider"
    );
  }
  return context;
};



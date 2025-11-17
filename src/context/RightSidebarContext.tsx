import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useState,
} from "react";

type RightSidebarContextValue = {
  isOpen: boolean;
  toggle: () => void;
  open: () => void;
  close: () => void;
};

const RightSidebarContext = createContext<RightSidebarContextValue | undefined>(
  undefined
);

type RightSidebarProviderProps = {
  children?: ReactNode;
};

export const RightSidebarProvider = ({
  children,
}: RightSidebarProviderProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggle = useCallback(() => {
    setIsOpen((prev) => !prev);
  }, []);

  const open = useCallback(() => {
    setIsOpen(true);
  }, []);

  const close = useCallback(() => {
    setIsOpen(false);
  }, []);

  const value: RightSidebarContextValue = {
    isOpen,
    toggle,
    open,
    close,
  };

  return (
    <RightSidebarContext.Provider value={value}>
      {children}
    </RightSidebarContext.Provider>
  );
};

export const useRightSidebar = () => {
  const context = useContext(RightSidebarContext);
  if (!context) {
    throw new Error(
      "useRightSidebar must be used within a RightSidebarProvider"
    );
  }
  return context;
};

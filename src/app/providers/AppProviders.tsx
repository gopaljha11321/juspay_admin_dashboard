import { ReactNode } from "react";
import { ThemeProvider } from "../../context/ThemeContext";
import { LeftSidebarProvider } from "../../context/LeftSidebarContext";
import { RightSidebarProvider } from "../../context/RightSidebarContext";

type AppProvidersProps = {
  children?: ReactNode;
};

export const AppProviders = ({ children }: AppProvidersProps) => {
  return (
    <ThemeProvider>
      <LeftSidebarProvider>
        <RightSidebarProvider>{children}</RightSidebarProvider>
      </LeftSidebarProvider>
    </ThemeProvider>
  );
};



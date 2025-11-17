import { ReactNode } from "react";
import { Sidebar } from "./Sidebar";
import { TopBar } from "./TopBar";
import RightSidebar from "./rightSideBar/RightSideBar";
import { useRightSidebar } from "src/context/RightSidebarContext";
import { useLeftSidebar } from "src/context/LeftSidebarContext";

type PageShellProps = {
  children?: ReactNode;
};

export const PageShell = ({ children }: PageShellProps) => {
  const { isOpen } = useRightSidebar();
  const { isOpen: isLeftOpen } = useLeftSidebar();

  return (
    <div
      className={`app-shell ${isOpen ? "app-shell--right-open" : ""} ${
        !isLeftOpen ? "app-shell--left-closed" : ""
      }`}
    >
      <Sidebar />
      <div className="app-shell__main">
        <TopBar />
        <main className="app-shell__content">{children}</main>
      </div>
      <RightSidebar />
    </div>
  );
};

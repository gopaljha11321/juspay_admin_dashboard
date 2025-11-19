import { useTheme } from "../../context/ThemeContext";
import { useLeftSidebar } from "../../context/LeftSidebarContext";
import { useRightSidebar } from "../../context/RightSidebarContext";
import Bell from "../../assets/svgs/bell";
import ClockCounterWise from "../../assets/svgs/clockCounterWise";
import Contact from "../../assets/svgs/contact";
import Star from "../../assets/svgs/star";
import { Switch } from "../ui/Switch";
import { SearchInput } from "../ui/searchInput";
import cn from "classnames";

export const TopBar = () => {
  const { theme, toggleTheme } = useTheme();
  const { toggle: toggleLeftSidebar } = useLeftSidebar();
  const { toggle: toggleRightSidebar } = useRightSidebar();

  return (
    <header className="topbar">
      <div className="topbar__left">
        <div className="topbar-icon" role="button" onClick={toggleLeftSidebar}>
          <Contact />
        </div>
        <div className="topbar-icon">
          <Star />
        </div>

        <div className="topbar__left-title">
          <span className="topbar__left-title-item">Dashboards</span>
          <span
            className={cn(
              "topbar__left-title-item",
              "topbar__left-title-slash"
            )}
          >
            /
          </span>
          <span
            className={cn("topbar__left-title-sub", "topbar__left-title-item")}
          >
            Default
          </span>
        </div>
      </div>

      <div className="topbar__right">
        <SearchInput hocStyles={{ width: "160px" }} />
        <div className="topbar__right-icons">
          <div className="topbar-icon">
            <Switch checked={theme === "dark"} onChange={toggleTheme} />
          </div>
          <button
            className="topbar-icon"
            role="button"
            onClick={toggleRightSidebar}
          >
            <ClockCounterWise />
          </button>
          <button
            className="topbar-icon"
            role="button"
            onClick={toggleRightSidebar}
          >
            <Bell />
          </button>
          <button
            className="topbar-icon"
            role="button"
            onClick={toggleRightSidebar}
          >
            <Contact />
          </button>
        </div>
      </div>
    </header>
  );
};

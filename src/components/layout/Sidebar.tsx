import { useState, type ReactNode } from "react";
import userIcon from "../../public/assets/images/userIcon.png";
import cn from "classnames";
import Dot from "../../public/assets/svgs/dot";
import PieChart from "../../public/assets/svgs/pieChart";
import Ecommerce from "../../public/assets/svgs/ecommerce";
import Folder from "../../public/assets/svgs/folder";
import Learning from "../../public/assets/svgs/learning";
import UserProfile from "../../public/assets/svgs/userProfile";
import Account from "../../public/assets/svgs/account";
import Corporate from "../../public/assets/svgs/corporate";
import Blog from "../../public/assets/svgs/blog";
import Social from "../../public/assets/svgs/social";
import ArrowLineDown from "../../public/assets/svgs/arrowLineDown";
import ChevronRight from "../../public/assets/svgs/chevronRight";
import { useLeftSidebar } from "src/context/LeftSidebarContext";

type NavItemConfig = {
  id: string;
  label: string;
  icon?: ReactNode;
  children?: NavItemConfig[];
  hideCollapseIcon?: boolean;
};

type NavSectionConfig = {
  id: string;
  title: string;
  items: NavItemConfig[];
};

const FAVORITES_ITEMS: NavItemConfig[] = [
  {
    id: "favorites-overview",
    label: "Overview",
    icon: <Dot />,
    hideCollapseIcon: true,
  },
  {
    id: "favorites-projects",
    label: "Projects",
    icon: <Dot />,
    hideCollapseIcon: true,
  },
];

const NAV_SECTIONS: NavSectionConfig[] = [
  {
    id: "dashboards",
    title: "Dashboards",
    items: [
      {
        id: "dashboard-default",
        label: "Default",
        icon: <PieChart />,
      },
      {
        id: "dashboard-ecommerce",
        label: "eCommerce",
        icon: <Ecommerce />,
      },
      {
        id: "dashboard-projects",
        label: "Projects",
        icon: <Folder />,
      },
      {
        id: "dashboard-online-courses",
        label: "Online Courses",
        icon: <Learning />,
      },
    ],
  },
  {
    id: "pages",
    title: "Pages",
    items: [
      {
        id: "page-user-profile",
        label: "User Profile",
        icon: <UserProfile />,
        children: [
          {
            id: "page-user-profile-overview",
            label: "Overview",
          },
          {
            id: "page-user-profile-projects",
            label: "Projects",
          },
          {
            id: "page-user-profile-campaigns",
            label: "Campaigns",
          },
          {
            id: "page-user-profile-documents",
            label: "Documents",
          },
          {
            id: "page-user-profile-followers",
            label: "Followers",
          },
        ],
      },
      {
        id: "page-account",
        label: "Account",
        icon: <Account />,
      },
      {
        id: "page-corporate",
        label: "Corporate",
        icon: <Corporate />,
      },
      {
        id: "page-blog",
        label: "Blog",
        icon: <Blog />,
      },
      {
        id: "page-social",
        label: "Social",
        icon: <Social />,
      },
    ],
  },
];

const SidebarNavItem = ({
  icon,
  hideCollapseIcon,
  label,
  isCollapsed,
}: {
  icon?: ReactNode;
  label: string;
  isCollapsed: boolean;
  hideCollapseIcon?: boolean;
}) => (
  <button
    type="button"
    className="sidebar__nav-item sidebar__nav-item--bullet "
  >
    {!hideCollapseIcon && (isCollapsed ? <ArrowLineDown /> : <ChevronRight />)}
    {icon}
    {!isCollapsed && <span className="sidebar__nav-label">{label}</span>}
  </button>
);

const SidebarNavGroup = ({
  item,
  isCollapsed,
  isOpen,
  onToggle,
}: {
  item: NavItemConfig;
  isCollapsed: boolean;
  isOpen: boolean;
  onToggle: () => void;
}) => (
  <div className="sidebar__nav-group">
    <button type="button" className="sidebar__nav-item" onClick={onToggle}>
      {isOpen ? <ArrowLineDown /> : <ChevronRight />}
      {item.icon && (
        <span className="sidebar__nav-icon" aria-hidden="true">
          {item.icon}
        </span>
      )}
      {!isCollapsed && <span className="sidebar__nav-label">{item.label}</span>}
    </button>

    {!isCollapsed && isOpen && item.children && item.children.length > 0 && (
      <ul className="sidebar__nav-list sidebar__nav-list--nested">
        {item.children.map((child) => (
          <li key={child.id}>
            <button
              type="button"
              className="sidebar__nav-item sidebar__nav-item--nested"
            >
              <span className="sidebar__nav-label">{child.label}</span>
            </button>
          </li>
        ))}
      </ul>
    )}
  </div>
);

const SidebarSection = ({
  title,
  items,
  isCollapsed,
  hideCollapseIcon,
}: {
  title: string;
  items: NavItemConfig[];
  isCollapsed: boolean;
  hideCollapseIcon?: boolean;
}) => {
  const [openGroupId, setOpenGroupId] = useState<string | null>(() => {
    const firstWithChildren = items.find(
      (item) => item.children && item.children.length > 0
    );
    return firstWithChildren?.id ?? null;
  });

  return (
    <div className="sidebar__section">
      {!isCollapsed && <p className="sidebar__section-label">{title}</p>}
      <ul className="sidebar__nav-list">
        {items.map((item) => {
          const hasChildren = !!item.children && item.children.length > 0;
          const isOpen = hasChildren && item.id === openGroupId;

          return (
            <li key={item.id}>
              {hasChildren ? (
                <SidebarNavGroup
                  item={item}
                  isCollapsed={isCollapsed}
                  isOpen={!!isOpen}
                  onToggle={() =>
                    setOpenGroupId((current) =>
                      current === item.id ? null : item.id
                    )
                  }
                />
              ) : (
                <SidebarNavItem
                  icon={item.icon}
                  label={item.label}
                  isCollapsed={isCollapsed}
                  hideCollapseIcon={hideCollapseIcon}
                />
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export const Sidebar = () => {
  const { isOpen } = useLeftSidebar();
  const [isCollapsed, setIsCollapsed] = useState(false);

  if (!isOpen) {
    return null;
  }

  return (
    <aside className={`sidebar ${isCollapsed ? "sidebar--collapsed" : ""}`}>
      <div className="sidebar__header">
        <div className="sidebar__profile">
          <img src={userIcon} alt="ByeWind" width={24} height={24} />
          {!isCollapsed && (
            <div className="sidebar__profile-info">
              <span className="sidebar__profile-name">ByeWind</span>
            </div>
          )}
        </div>
      </div>

      {!isCollapsed && (
        <div className="sidebar__section_nav">
          <div
            className="sidebar__tabs"
            role="tablist"
            aria-label="Navigation view"
          >
            <button type="button" role="tab" aria-selected="true">
              <span
                className={cn("sidebar__tab-text", {
                  "sidebar__tab-text--active": true,
                })}
                aria-hidden="true"
              >
                Favorites
              </span>
            </button>
            <button type="button" role="tab" aria-selected="false">
              <span className="sidebar__tab-text" aria-hidden="true">
                Recently
              </span>
            </button>
          </div>
          <div>
            <ul className="sidebar__nav-list">
              {FAVORITES_ITEMS.map((item) => (
                <li key={item.id}>
                  <SidebarNavItem
                    icon={item.icon}
                    label={item.label}
                    isCollapsed={isCollapsed}
                    hideCollapseIcon={item.hideCollapseIcon}
                  />
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      <nav className="sidebar__nav" aria-label="Primary">
        {NAV_SECTIONS.map((section) => (
          <SidebarSection
            key={section.id}
            title={section.title}
            items={section.items}
            isCollapsed={isCollapsed}
          />
        ))}
      </nav>
    </aside>
  );
};

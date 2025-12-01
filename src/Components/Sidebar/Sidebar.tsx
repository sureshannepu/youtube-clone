import React from "react";

import home from "../../assets/home.png";
import game_icon from "../../assets/game_icon.png";
import automobiles from "../../assets/automobiles.png";
import sports from "../../assets/sports.png";
import entertainment from "../../assets/entertainment.png";
import tech from "../../assets/tech.png";
import music from "../../assets/music.png";
import blogs from "../../assets/blogs.png";
import news from "../../assets/news.png";

import jack from "../../assets/jack.png";
import simon from "../../assets/simon.png";
import tom from "../../assets/tom.png";
import megan from "../../assets/megan.png";
import cameron from "../../assets/cameron.png";

import { useAppStore } from "../../store/useAppStore";

const Sidebar: React.FC = () => {
  const { isCollapsed, category, setCategory } = useAppStore();
  return (
    <div
      className={`
        h-full bg-white dark:bg-gray-900 pt-4 transition-all duration-300
        ${isCollapsed ? "w-16 px-2" : "w-60 px-4"}
      `}
    >

      {/* MAIN MENU */}
      <div className="flex flex-col">

        <SidebarItem
          icon={home}
          label="Home"
          isCollapsed={isCollapsed}
          active={category === 0}
          onClick={() => setCategory(0)}
        />

        <SidebarItem
          icon={game_icon}
          label="Gaming"
          isCollapsed={isCollapsed}
          active={category === 20}
          onClick={() => setCategory(20)}
        />

        <SidebarItem
          icon={automobiles}
          label="Automobiles"
          isCollapsed={isCollapsed}
          active={category === 2}
          onClick={() => setCategory(2)}
        />

        <SidebarItem
          icon={sports}
          label="Sports"
          isCollapsed={isCollapsed}
          active={category === 17}
          onClick={() => setCategory(17)}
        />

        <SidebarItem
          icon={entertainment}
          label="Entertainment"
          isCollapsed={isCollapsed}
          active={category === 24}
          onClick={() => setCategory(24)}
        />

        <SidebarItem
          icon={tech}
          label="Technology"
          isCollapsed={isCollapsed}
          active={category === 28}
          onClick={() => setCategory(28)}
        />

        <SidebarItem
          icon={music}
          label="Music"
          isCollapsed={isCollapsed}
          active={category === 10}
          onClick={() => setCategory(10)}
        />

        <SidebarItem
          icon={blogs}
          label="Blogs"
          isCollapsed={isCollapsed}
          active={category === 22}
          onClick={() => setCategory(22)}
        />

        <SidebarItem
          icon={news}
          label="News"
          isCollapsed={isCollapsed}
          active={category === 25}
          onClick={() => setCategory(25)}
        />
      </div>

      {/* Divider only when expanded */}
      {!isCollapsed && <div className="my-5 border-b border-gray-300 dark:border-gray-700"></div>}

      {/* SUBSCRIBED SECTION */}
      {!isCollapsed && (
        <>
          <h1 className="text-sm text-gray-500 dark:text-gray-400 mb-3">SUBSCRIBED</h1>

          <div className="flex flex-col gap-1 mb-10">
            <SubscribedItem img={jack} name="PewDiePie" />
            <SubscribedItem img={simon} name="MrBeast" />
            <SubscribedItem img={tom} name="Justin Bieber" />
            <SubscribedItem img={megan} name="5-Minute Crafts" />
            <SubscribedItem img={cameron} name="Nas Daily" />
          </div>
        </>
      )}
    </div>
  );
};

export default Sidebar;

/* ---------------------- Reusable Components ---------------------- */

interface SidebarItemProps {
  icon: string;
  label: string;
  isCollapsed: boolean;
  active?: boolean;
  onClick: () => void;
}

const SidebarItem: React.FC<SidebarItemProps> = ({
  icon,
  label,
  isCollapsed,
  active,
  onClick,
}) => (
  <div
    className={`flex items-center gap-4 cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800 py-2 px-3 rounded-lg transition-colors ${active ? 'bg-red-50 dark:bg-red-900/20' : ''}`}
    onClick={onClick}
  >
    <div className="flex items-center justify-center shrink-0">
      <img
        src={icon}
        alt={label}
        className={`w-5 h-5 ${active ? 'opacity-100' : 'opacity-70'} dark:invert`}
      />
    </div>

    {!isCollapsed && (
      <p
        className={`whitespace-nowrap text-sm ${active
          ? "text-red-600 font-bold"
          : "text-gray-800 dark:text-gray-200 font-medium"
          }`}
      >
        {label}
      </p>
    )}
  </div>
);

interface SubscribedItemProps {
  img: string;
  name: string;
}

const SubscribedItem: React.FC<SubscribedItemProps> = ({ img, name }) => (
  <div className="flex items-center gap-3 cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800 p-2 rounded-lg transition">
    <img src={img} alt={name} className="w-7 h-7 rounded-full shrink-0" />
    <p className="text-gray-800 dark:text-gray-200 whitespace-nowrap overflow-hidden text-ellipsis">{name}</p>
  </div>
);

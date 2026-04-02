"use client";

import { Home, ClipboardList, Mail, User, Fingerprint } from "lucide-react";
import { cn } from "@/lib/utils";

interface BottomNavigationProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const leftNavItems = [
  { id: "home", icon: Home, label: "Home" },
  { id: "rekap", icon: ClipboardList, label: "Rekap Absen" },
];

const rightNavItems = [
  { id: "messages", icon: Mail, label: "Pesan" },
  { id: "profile", icon: User, label: "Profile" },
];

function NavButton({
  item,
  isActive,
  onTabChange,
}: {
  item: (typeof leftNavItems)[0];
  isActive: boolean;
  onTabChange: (tab: string) => void;
}) {
  return (
    <button
      key={item.id}
      onClick={() => onTabChange(item.id)}
      className={cn(
        "flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition-all duration-200",
        isActive
          ? "text-primary"
          : "text-muted-foreground hover:text-foreground",
      )}
    >
      <div
        className={cn(
          "relative p-2 rounded-xl transition-all duration-200",
          isActive && "bg-primary/10",
        )}
      >
        <item.icon
          className={cn(
            "h-5 w-5 transition-all duration-200",
            isActive && "scale-110",
          )}
        />
      </div>
      <span
        className={cn(
          "text-[10px] font-medium transition-colors duration-200",
          isActive ? "text-primary" : "text-muted-foreground",
        )}
      >
        {item.label}
      </span>
    </button>
  );
}

export function BottomNavigation({
  activeTab,
  onTabChange,
}: BottomNavigationProps) {
  return (
    <nav className="absolute bottom-0 left-0 right-0 bg-card border-t border-border/50 px-2 pt-2 pb-6 safe-area-bottom">
      <div className="flex items-center justify-around">
        {/* Left nav items */}
        {leftNavItems.map((item) => (
          <NavButton
            key={item.id}
            item={item}
            isActive={activeTab === item.id}
            onTabChange={onTabChange}
          />
        ))}

        {/* Center Absen Button */}
        <div className="relative -mt-8">
          <button
            onClick={() => onTabChange("absen")}
            className={cn("flex flex-col items-center gap-1 group")}
          >
            <div
              className={cn(
                "w-14 h-14 rounded-full flex items-center justify-center shadow-lg shadow-primary/30 transition-all duration-200 group-hover:scale-105 group-active:scale-95",
                activeTab === "absen"
                  ? "bg-primary ring-4 ring-primary/20"
                  : "bg-primary",
              )}
            >
              <Fingerprint className="h-7 w-7 text-primary-foreground" />
            </div>
            <span
              className={cn(
                "text-[10px] font-semibold transition-colors duration-200",
                activeTab === "absen"
                  ? "text-primary"
                  : "text-muted-foreground",
              )}
            ></span>
          </button>
        </div>

        {/* Right nav items */}
        {rightNavItems.map((item) => (
          <NavButton
            key={item.id}
            item={item}
            isActive={activeTab === item.id}
            onTabChange={onTabChange}
          />
        ))}
      </div>
    </nav>
  );
}

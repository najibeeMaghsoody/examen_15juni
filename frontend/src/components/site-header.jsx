import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Search, Bell, Menu, Moon, Sun } from "lucide-react";
import { useAuth } from "../contexts/AuthContext";
import { Avatar, AvatarFallback } from "./ui/avatar";

export default function SiteHeader({ onMenuClick }) {
  const { user, roles, loading } = useAuth();
  const location = useLocation();
  const [darkMode, setDarkMode] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const roleMap = {
    student: "Leerling",
    instructor: "Instructeur",
    owner: "Eigenaar",
  };
  const getInitials = () => {
    if (!user?.email) return "U";
    return user.email
      .split("@")[0]
      .split(".")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <div className="sticky top-0 z-40 px-4 pt-4">
      <header className="mx-auto flex max-w-6xl gap-4 items-center justify-between rounded-full border border-border bg-card/90 px-3 py-2 shadow-soft backdrop-blur-xl">
        {/* Menu Button (Mobile) */}
        <button
          onClick={onMenuClick}
          className="lg:hidden p-2 rounded-full bg-secondary/50 hover:bg-secondary transition-colors"
        >
          <Menu className="w-4 h-4" />
        </button>

        {/* Search Bar */}
        <div className="relative w-full hidden lg:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search..."
            className="
                w-full
                h-9
                bg-secondary/50
                rounded-full
                pl-9
                pr-4
                outline-none
                text-foreground
                text-sm
                placeholder:text-muted-foreground
                border
                border-border/50
                focus:border-primary/50
                focus:ring-1
                focus:ring-primary/50
                transition-all
              "
          />
        </div>

        {/* Right Section - Actions */}
        <div className="flex items-center gap-2 pr-1">
          {/* Dark Mode Toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 rounded-full bg-secondary/50 hover:bg-secondary transition-colors text-muted-foreground hover:text-primary"
          >
            {darkMode ? (
              <Sun className="w-4 h-4" />
            ) : (
              <Moon className="w-4 h-4" />
            )}
          </button>

          {/* Notifications */}
          <button className="p-2 rounded-full bg-secondary/50 hover:bg-secondary transition-colors text-muted-foreground hover:text-primary relative">
            <Bell className="w-4 h-4" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-destructive rounded-full"></span>
          </button>

          {/* User Section - No Dropdown */}
          {!loading && user && (
            <div className="flex items-center gap-2 px-2 py-1 rounded-full bg-secondary/30">
              <Avatar className="w-8 h-8 bg-linear-to-r from-primary to-cyan-600">
                <AvatarFallback className="text-foreground text-xs">
                  {getInitials()}
                </AvatarFallback>
              </Avatar>

              <div className="hidden lg:block text-left">
                <p className="font-medium text-sm text-foreground">
                  {user.email?.split("@")[0] || "User"}
                </p>
                <p className="text-xs text-muted-foreground capitalize">
                  {roleMap[user?.role] || "Onbekend"}
                </p>
              </div>
            </div>
          )}
        </div>
      </header>
    </div>
  );
}

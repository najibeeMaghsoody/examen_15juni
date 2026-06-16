import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  BookOpen,
  BarChart3,
  LogOut,
  Calendar,
  Settings,
} from "lucide-react";
import logo from "../assets/logo.png";
import AuthService from "../services/AuthService";

const Sidebar = ({ isOpen, onClose }) => {
  const location = useLocation();
  const navigate = useNavigate();

  // 👇 user state
  const [user, setUser] = useState(null);

  // 👇 user ophalen (correct React way)
  useEffect(() => {
    const loadUser = async () => {
      const data = await AuthService.getCurrentUser();
      setUser(data);
    };

    loadUser();
  }, []);

  const role = user?.role;

  const handleSignOut = async () => {
    await AuthService.logout();
    navigate("/login");
  };

  // 👇 ROLE BASED MENU
  const menuConfig = {
    student: [
      {
        name: "Dashboard",
        path: "/dashboard",
        icon: LayoutDashboard,
      },
      {
        name: "my lessons",
        path: "/student/lessons",
        icon: Calendar,
      },
      {
        name: "weekly schedule",
        path: "/student/schedule",
        icon: BookOpen,
      },
      {
        name: "profile",
        path: "/student/profile",
        icon: Users,
      },
    ],

    instructor: [
      {
        name: "Dashboard",
        path: "/instructor/dashboard",
        icon: LayoutDashboard,
      },
      {
        name: "Students",
        path: "/instructor/students",
        icon: Users,
      },
      {
        name: "Lessons",
        path: "/instructor/lessons",
        icon: BookOpen,
      },
      {
        name: "Schedule",
        path: "/instructor/schedule",
        icon: Calendar,
      },
    ],

    owner: [
      {
        name: "Dashboard",
        path: "/admin/dashboard",
        icon: LayoutDashboard,
      },
      {
        name: "Users",
        path: "/admin/users",
        icon: Users,
      },
      {
        name: "Analytics",
        path: "/admin/analytics",
        icon: BarChart3,
      },
      {
        name: "Settings",
        path: "/admin/settings",
        icon: Settings,
      },
    ],
  };

  const menuItems = menuConfig[role] || menuConfig.student;

  return (
    <>
      {/* Desktop Sidebar */}
      <div className="hidden lg:flex fixed left-0 top-0 w-20 h-screen gradient-card border-r border-border/50 z-50 backdrop-blur-sm">
        <div className="flex flex-col items-center w-full py-6">
          {/* Logo */}
          <div className="bg-primary p-3 rounded-md shadow-lg mb-8">
            <img src={logo} alt="Logo" className="w-8 h-8 object-contain" />
          </div>

          {/* Menu Items */}
          <div className="flex flex-col gap-3">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const active = location.pathname === item.path;

              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`
                    w-12 h-12 rounded-md flex items-center justify-center transition-all duration-200 group relative
                    ${
                      active
                        ? "bg-primary text-white shadow-glow"
                        : "text-muted-foreground hover:bg-primary hover:text-zinc-900"
                    }
                  `}
                >
                  <Icon className="w-5 h-5" />

                  <span className="absolute left-full ml-3 px-2 py-1 bg-secondary text-foreground text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                    {item.name}
                  </span>
                </Link>
              );
            })}
          </div>

          {/* Logout Button */}
          <button
            className="mt-auto mb-5 w-12 h-12 rounded-md bg-primary text-foreground hover:bg-primary/30 transition-all duration-200 flex items-center justify-center group relative"
            onClick={handleSignOut}
          >
            <LogOut className="w-5 h-5" />
            <span className="absolute left-full ml-3 px-2 py-1 bg-secondary text-foreground text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
              Logout
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Sidebar Overlay */}
      {isOpen && (
        <>
          <div
            className="fixed inset-0 bg-black/50 z-50 lg:hidden"
            onClick={onClose}
          />
          <div className="fixed left-0 top-0 w-64 h-screen gradient-card border-r border-border/50 z-50 lg:hidden animate-in slide-in-from-left duration-300">
            <div className="flex flex-col h-full py-6">
              {/* Logo */}
              <div className="flex items-center gap-3 px-6 mb-8">
                <div className="p-2 rounded-2xl bg-primary/20">
                  <img
                    src={logo}
                    alt="Logo"
                    className="w-8 h-8 object-contain"
                  />
                </div>
                <span className="text-xl font-bold text-gradient">
                  HealthApp
                </span>
              </div>

              {/* Menu Items */}
              <div className="flex-1 px-4 space-y-2">
                {menuItems.map((item) => {
                  const Icon = item.icon;
                  const active = location.pathname === item.path;

                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      onClick={onClose}
                      className={`
                        flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200
                        ${
                          active
                            ? "bg-primary text-white shadow-glow"
                            : "text-muted-foreground hover:bg-secondary/30 hover:text-teal-400"
                        }
                      `}
                    >
                      <Icon className="w-5 h-5" />
                      <span className="text-sm font-medium">{item.name}</span>
                    </Link>
                  );
                })}
              </div>

              {/* Logout Button */}
              <div className="px-4 pt-4 border-t border-border/50">
                <button
                  onClick={handleSignOut}
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-destructive-foreground transition-all duration-200"
                >
                  <LogOut className="w-5 h-5" />
                  <span className="text-sm font-medium">Logout</span>
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default Sidebar;

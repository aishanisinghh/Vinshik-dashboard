import { useState } from "react";
import { NavLink } from "react-router-dom";
import logo from "../assets/Logo.svg";
import {
  Home,
  Calendar,
  MapPinned,
  Users,
  Briefcase,
  FileText,
  Sparkles,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const links = [
  { to: "/home", label: "Home", icon: Home },
  { to: "/calendar", label: "Calendar", icon: Calendar },
  { to: "/map", label: "Map", icon: MapPinned },
  { to: "/clients", label: "Clients", icon: Users },
  { to: "/jobs", label: "Jobs", icon: Briefcase },
  { to: "/quotes", label: "Quotes", icon: FileText },
  { to: "/services", label: "My Services", icon: Sparkles },
];

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={`relative border-r bg-white flex flex-col transition-all duration-300 ${
        collapsed ? "w-20" : "w-64"
      }`}
    >
      {/* Logo + Arrow */}
      <div className="flex items-center justify-center relative my-6">
        {!collapsed && (
          <img src={logo} alt="VinShik Logo" className="h-12 w-40" />
        )}

        {/* Arrow toggle button */}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="absolute right-[-14px] top-1/2 transform -translate-y-1/2 bg-white border rounded-full shadow p-1 hover:bg-gray-100"
        >
          {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
        </button>
      </div>

      {/* Navigation */}
      <nav className="space-y-1 px-3 flex-1">
        {links.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `nav-item ${isActive ? "nav-item-active" : ""}`
            }
          >
            <Icon size={18} />
            {!collapsed && <span>{label}</span>}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}

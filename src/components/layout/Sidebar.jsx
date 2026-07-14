import {
  LayoutDashboard,
  Calendar,
  Wrench,
  Users,
  Boxes,
  BarChart3,
  Settings,
} from "lucide-react";

const menu = [
  { icon: LayoutDashboard, label: "Dashboard" },
  { icon: Calendar, label: "Workshop" },
  { icon: Wrench, label: "Jobs" },
  { icon: Users, label: "Customers" },
  { icon: Boxes, label: "Inventory" },
  { icon: BarChart3, label: "Reports" },
  { icon: Settings, label: "Settings" },
];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <h2 className="logo">🚗 Cogwork</h2>

      {menu.map((item) => (
        <button key={item.label} className="menuButton">
          <item.icon size={18} />
          <span>{item.label}</span>
        </button>
      ))}
    </aside>
  );
}
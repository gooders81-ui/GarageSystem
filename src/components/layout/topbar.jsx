import { Bell, Search, UserCircle } from "lucide-react";

export default function Topbar() {
  return (
    <header className="topbar">
      <div className="search">
        <Search size={18} />
        <input placeholder="Search customers, jobs or vehicles..." />
      </div>

      <div className="topIcons">
        <Bell />
        <UserCircle size={28} />
      </div>
    </header>
  );
}
import { FiMenu, FiSearch } from "react-icons/fi";
import UserMenu from "./UserMenu";

export default function Navbar({ onMenuClick }) {
  return (
    <header className="sticky top-0 z-30 glass flex items-center gap-4 px-4 md:px-6 py-3">
      <button onClick={onMenuClick} className="md:hidden text-white">
        <FiMenu size={22} />
      </button>

      <div className="flex-1 max-w-md relative">
        <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" size={16} />
        <input
          type="text"
          placeholder="Search songs, albums, artists..."
          className="w-full bg-card rounded-full pl-9 pr-4 py-2 text-sm outline-none focus:ring-2 focus:ring-primary transition-all"
        />
      </div>

      <div className="ml-auto">
        <UserMenu />
      </div>
    </header>
  );
}
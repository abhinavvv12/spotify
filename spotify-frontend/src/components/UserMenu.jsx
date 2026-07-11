import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { FiUser, FiLogOut, FiChevronDown } from "react-icons/fi";
import { useAuth } from "../context/AuthContext";

export default function UserMenu() {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  if (!user) return null;

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-2 bg-card hover:bg-card-hover rounded-full pl-1 pr-3 py-1 transition-colors"
      >
        <span className="w-7 h-7 rounded-full bg-primary flex items-center justify-center text-xs font-bold text-black">
          {user.username?.[0]?.toUpperCase()}
        </span>
        <span className="text-sm font-medium hidden sm:inline">{user.username}</span>
        <FiChevronDown size={14} className="text-muted" />
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-44 bg-card-hover rounded-lg shadow-card py-1 z-50">
          <Link
            to="/profile"
            onClick={() => setOpen(false)}
            className="flex items-center gap-2 px-4 py-2 text-sm hover:bg-white/10"
          >
            <FiUser size={16} /> Profile
          </Link>
          <button
            onClick={() => {
              setOpen(false);
              logout();
            }}
            className="w-full flex items-center gap-2 px-4 py-2 text-sm text-left hover:bg-white/10"
          >
            <FiLogOut size={16} /> Logout
          </button>
        </div>
      )}
    </div>
  );
}
import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import { FiHome, FiDisc, FiUpload, FiGrid, FiX, FiMusic } from "react-icons/fi";
import { useAuth } from "../context/AuthContext";

const linkBase =
  "flex items-center gap-4 px-4 py-3 rounded-lg text-sm font-medium transition-colors duration-200";

export default function Sidebar({ isOpen, onClose }) {
  const { isArtist } = useAuth();

  const navItem = (to, Icon, label) => (
    <NavLink
      to={to}
      onClick={onClose}
      className={({ isActive }) =>
        `${linkBase} ${
          isActive
            ? "bg-card-hover text-white"
            : "text-muted hover:text-white hover:bg-card"
        }`
      }
    >
      <Icon size={20} />
      {label}
    </NavLink>
  );

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-40 md:hidden"
          onClick={onClose}
        />
      )}

      <motion.aside
        initial={false}
        animate={{ x: isOpen ? 0 : "-100%" }}
        transition={{ type: "tween", duration: 0.25 }}
        className="fixed md:static top-0 left-0 h-screen w-64 bg-sidebar z-50 flex flex-col p-4 md:translate-x-0"
        style={{ transform: undefined }}
      >
        <div className="flex items-center justify-between mb-8 px-2">
          <div className="flex items-center gap-2 text-primary">
            <FiMusic size={28} />
            <span className="text-xl font-bold text-white">Resonance</span>
          </div>
          <button onClick={onClose} className="md:hidden text-muted hover:text-white">
            <FiX size={22} />
          </button>
        </div>

        <nav className="flex flex-col gap-1">
          {navItem("/", FiHome, "Home")}
          {navItem("/albums", FiDisc, "Albums")}
          {isArtist && navItem("/dashboard", FiGrid, "Dashboard")}
          {isArtist && navItem("/upload", FiUpload, "Upload Music")}
        </nav>

        <div className="mt-auto pt-4 border-t border-white/10">
          {navItem("/profile", FiGrid, "Profile")}
        </div>
      </motion.aside>
    </>
  );
}
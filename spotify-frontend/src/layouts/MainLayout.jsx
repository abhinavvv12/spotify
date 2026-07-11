import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import useDisclosure from "../hooks/useDisclosure";

export default function MainLayout() {
  const { isOpen, toggle, close } = useDisclosure(false);

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      <Sidebar isOpen={isOpen} onClose={close} />

      <div className="flex-1 flex flex-col min-w-0">
        <Navbar onMenuClick={toggle} />
        <main className="flex-1 overflow-y-auto px-4 md:px-8 py-6 pb-28">
          <Outlet />
        </main>
      </div>

      {/* Player will be mounted here in a later step */}
    </div>
  );
}
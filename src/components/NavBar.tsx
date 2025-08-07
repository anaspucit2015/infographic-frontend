import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";

const links = [
  { name: "Home", path: "/" },
  { name: "Create", path: "/create" },
  { name: "Upgrade", path: "/subscribe" },
  { name: "About", path: "/about" },
  { name: "Contact", path: "/contact" },
];

export function NavBar() {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const { isAuthenticated, logout } = useAuth();

  // Hide navbar if user is authenticated (sidebar will handle navigation)
  if (isAuthenticated) {
    return null;
  }

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-lg px-4 py-4">
      <div className="flex items-center justify-between">
        {/* Left: Logo */}
        <Link to="/" className="text-2xl font-extrabold tracking-tight text-blue-800 hover:opacity-80">
          Li Pro
        </Link>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-blue-800"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-4">
          <ul className="flex gap-1 md:gap-3">
            {links.map((link) => (
              <li key={link.name}>
                <Link
                  to={link.path}
                  className={cn(
                    "px-3 py-2 rounded-md font-medium hover:bg-blue-50 transition text-blue-900",
                    location.pathname === link.path
                      ? "bg-blue-100 font-bold underline underline-offset-4"
                      : ""
                  )}
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            to="/login"
            className="ml-5 px-4 py-2 bg-blue-700 text-white rounded-md hover:bg-blue-800 transition text-sm font-medium"
          >
            Login
          </Link>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="mt-4 md:hidden space-y-2">
          {links.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => setMenuOpen(false)}
              className={cn(
                "block w-full text-left px-4 py-2 rounded-md font-medium hover:bg-blue-50 transition text-blue-900",
                location.pathname === link.path
                  ? "bg-blue-100 font-bold underline underline-offset-4"
                  : ""
              )}
            >
              {link.name}
            </Link>
          ))}
          <Link
            to="/login"
            onClick={() => setMenuOpen(false)}
            className="block w-full text-left px-4 py-2 bg-blue-700 text-white rounded-md hover:bg-blue-800 transition text-sm font-medium"
          >
            Login
          </Link>
        </div>
      )}
    </nav>
  );
}

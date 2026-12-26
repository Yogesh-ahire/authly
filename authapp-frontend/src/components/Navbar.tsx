
import { NavLink, useNavigate } from "react-router";
import { Button } from "./ui/button";
import useAuth from "@/auth/store";
import {
  ShieldCheck,
  LayoutDashboard,
  UserRound,
  LogOut,
  Home,
  Menu,
  X,
} from "lucide-react";
import { useState } from "react";

function Navbar() {
  const checkLogin = useAuth((state) => state.checkLogin);
  const user = useAuth((state) => state.user);
  const logout = useAuth((state) => state.logout);

  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isLoggedIn = checkLogin();

  const userName = user?.name || "User";
  const initials = userName
    .trim()
    .split(/\s+/)
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium transition-all duration-200 ${
      isActive
        ? "bg-violet-500/10 text-violet-600 dark:text-violet-400"
        : "text-slate-600 hover:bg-slate-100 hover:text-violet-600 dark:text-slate-300 dark:hover:bg-white/5 dark:hover:text-violet-400"
    }`;

  const handleLogout = () => {
    logout();
    setMobileMenuOpen(false);
    navigate("/", { replace: true });
  };

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/80 backdrop-blur-xl dark:border-white/10 dark:bg-[#080b16]/85">

      <div className="mx-auto flex h-[72px] max-w-[1600px] items-center justify-between px-4 sm:px-6 lg:px-10">

        {/* Brand */}
        <NavLink
          to="/"
          className="group flex shrink-0 items-center gap-2.5"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-cyan-500 shadow-lg shadow-violet-500/20 transition group-hover:scale-105">
            <ShieldCheck className="h-6 w-6 text-white" />
          </div>

          <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
            Auth<span className="text-violet-500">ly</span>
          </span>
        </NavLink>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-2 md:flex">

          {!isLoggedIn ? (
            <>
              <NavLink to="/" end className={linkClass}>
                <Home size={16} />
                Home
              </NavLink>

              <NavLink to="/login">
                <Button
                  variant="ghost"
                  className="rounded-xl font-semibold"
                >
                  Login
                </Button>
              </NavLink>

              <NavLink to="/signup">
                <Button className="rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-5 font-semibold text-white shadow-md shadow-violet-500/20 transition hover:-translate-y-0.5 hover:shadow-violet-500/30">
                  Get Started
                </Button>
              </NavLink>
            </>
          ) : (
            <>
              <NavLink to="/dashboard" className={linkClass}>
                <LayoutDashboard size={16} />
                Dashboard
              </NavLink>

            
              <div className="mx-2 h-8 w-px bg-slate-200 dark:bg-white/10" />

              {/* User profile */}
              <NavLink
                to="/dashboard/profile"
                className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 transition hover:border-violet-500/30 dark:border-white/10 dark:bg-white/[0.03]"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-violet-600 to-cyan-500 text-xs font-bold text-white">
                  {initials || "U"}
                </div>

                <span className="max-w-[120px] truncate text-sm font-semibold">
                  {userName}
                </span>
              </NavLink>

              <Button
                onClick={handleLogout}
                variant="outline"
                className="ml-1 gap-2 rounded-xl border-slate-200 font-semibold hover:border-red-500/30 hover:bg-red-500/5 hover:text-red-500 dark:border-white/10"
              >
                <LogOut size={16} />
                Logout
              </Button>
            </>
          )}
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-700 transition hover:bg-slate-100 dark:border-white/10 dark:text-white dark:hover:bg-white/5 md:hidden"
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>

      {/* Mobile navigation */}
      {mobileMenuOpen && (
        <div className="border-t border-slate-200 bg-white/95 px-4 py-4 backdrop-blur-xl dark:border-white/10 dark:bg-[#0d1222]/95 md:hidden">

          <div className="mx-auto flex max-w-[1600px] flex-col gap-2">

            {!isLoggedIn ? (
              <>
                <NavLink
                  to="/"
                  end
                  className={linkClass}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <Home size={17} />
                  Home
                </NavLink>

                <NavLink
                  to="/login"
                  className={linkClass}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Login
                </NavLink>

                <NavLink
                  to="/signup"
                  onClick={() => setMobileMenuOpen(false)}
                  className="mt-2"
                >
                  <Button className="w-full rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 font-semibold text-white">
                    Get Started
                  </Button>
                </NavLink>
              </>
            ) : (
              <>
                <div className="mb-2 flex items-center gap-3 rounded-xl border border-violet-500/20 bg-violet-500/5 p-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-violet-600 to-cyan-500 text-sm font-bold text-white">
                    {initials || "U"}
                  </div>

                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold">
                      {userName}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Authly Account
                    </p>
                  </div>
                </div>

                <NavLink
                  to="/dashboard"
                  className={linkClass}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <LayoutDashboard size={17} />
                  Dashboard
                </NavLink>

                <NavLink
                  to="/dashboard/profile"
                  className={linkClass}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <UserRound size={17} />
                  My Profile
                </NavLink>

                <Button
                  onClick={handleLogout}
                  variant="outline"
                  className="mt-2 w-full justify-center gap-2 rounded-xl border-red-500/20 text-red-500 hover:bg-red-500/5"
                >
                  <LogOut size={17} />
                  Logout
                </Button>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;

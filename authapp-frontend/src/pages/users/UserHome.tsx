
import { useState } from "react";
// import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { NavLink } from "react-router";
import {
  ShieldCheck,
  Monitor,
  Clock3,
  ArrowUpRight,
  ArrowRight,
  UserRound,
  LockKeyhole,
  Smartphone,
  Laptop,
  MapPin,
  CheckCircle2,
  AlertCircle,
  Settings,
  ChevronRight,
  CalendarDays,
  LayoutDashboard,
  Shield,
} from "lucide-react";
import { getCurrentUser } from "@/services/AuthService";
import useAuth from "@/auth/store";
import toast from "react-hot-toast";
import { Spinner } from "@/components/ui/spinner";

const stats = [
  {
    title: "Account Status",
    value: "Active",
    subtitle: "Your account is protected",
    icon: ShieldCheck,
    color: "text-emerald-500",
    bg: "bg-emerald-500/10",
    trend: "Verified",
  },
  {
    title: "Active Sessions",
    value: "02",
    subtitle: "Devices currently signed in",
    icon: Monitor,
    color: "text-violet-500",
    bg: "bg-violet-500/10",
    trend: "View sessions",
  },
  {
    title: "Last Login",
    value: "Today",
    subtitle: "December 25, 2026",
    icon: Clock3,
    color: "text-cyan-500",
    bg: "bg-cyan-500/10",
    trend: "09:42 AM",
  },
  {
    title: "Security Score",
    value: "92%",
    subtitle: "Your account security level",
    icon: Shield,
    color: "text-amber-500",
    bg: "bg-amber-500/10",
    trend: "Excellent",
  },
];

const activities = [
  {
    device: "Windows PC",
    browser: "Chrome · Windows 11",
    location: "Nashik, India",
    time: "Today, 09:42 AM",
    icon: Laptop,
    status: "Current session",
    current: true,
  },
  {
    device: "Android Device",
    browser: "Chrome · Android",
    location: "Mumbai, India",
    time: "Yesterday, 08:15 PM",
    icon: Smartphone,
    status: "Successful",
    current: false,
  },
  {
    device: "Windows PC",
    browser: "Edge · Windows 11",
    location: "Nashik, India",
    time: "Dec 22, 2026 · 11:30 AM",
    icon: Laptop,
    status: "Successful",
    current: false,
  },
];

const quickActions = [
  {
    title: "Edit Profile",
    description: "Manage your personal information",
    icon: UserRound,
    to: "/profile",
    color: "text-violet-500",
    bg: "bg-violet-500/10",
  },
  {
    title: "Change Password",
    description: "Keep your account secure",
    icon: LockKeyhole,
    to: "/change-password",
    color: "text-cyan-500",
    bg: "bg-cyan-500/10",
  },
  {
    title: "Manage Sessions",
    description: "Review your signed-in devices",
    icon: Monitor,
    to: "/sessions",
    color: "text-emerald-500",
    bg: "bg-emerald-500/10",
  },
];

const UserHome = () => {
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(false);
  const [apiLoding, setApiLoding] = useState<boolean>(false)
  
const user = useAuth((state) => state.user);

  const userName = user?.name;
  //   const firstLetter = userName.charAt(0).toUpperCase();

  const accessAPI = async ()=>{
    setApiLoding(true);
    try{
      const response = await getCurrentUser(user?.email);
      console.log(response);
      toast.success(`Secure APIs are Accesseble!`);
    }catch(error){
      toast.error(`Something got Wrong!!.. ${error}`);
    }finally{
      setApiLoding(false);
    }

  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors duration-300 dark:bg-[#080b16] dark:text-white">

      {/* Dashboard layout */}
      <div className="flex min-h-screen">

        {/* Sidebar overlay */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Sidebar */}
        <aside
          className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-slate-200 bg-white transition-transform duration-300 dark:border-white/10 dark:bg-[#0d1222] lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"
            }`}
        >


          {/* Navigation */}
          <div className="flex-1 px-4 py-7">
            <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-[0.15em] text-slate-400">
              Workspace
            </p>

            <nav className="space-y-2">
              <NavLink
                to="/dashboard"
                className="flex items-center gap-3 rounded-xl bg-violet-500/10 px-4 py-3 font-semibold text-violet-600 dark:text-violet-400"
              >
                <LayoutDashboard size={19} />
                Overview
              </NavLink>

              <NavLink
                to="/profile"
                className="flex items-center gap-3 rounded-xl px-4 py-3 text-slate-600 transition hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/5"
              >
                <UserRound size={19} />
                My Profile
              </NavLink>

              <NavLink
                to="/sessions"
                className="flex items-center gap-3 rounded-xl px-4 py-3 text-slate-600 transition hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/5"
              >
                <Monitor size={19} />
                Sessions
              </NavLink>

              <NavLink
                to="/security"
                className="flex items-center gap-3 rounded-xl px-4 py-3 text-slate-600 transition hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/5"
              >
                <Shield size={19} />
                Security
              </NavLink>
            </nav>

            <p className="mb-4 mt-10 px-3 text-xs font-semibold uppercase tracking-[0.15em] text-slate-400">
              Preferences
            </p>

            <nav className="space-y-2">
              <NavLink
                to="/settings"
                className="flex items-center gap-3 rounded-xl px-4 py-3 text-slate-600 transition hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/5"
              >
                <Settings size={19} />
                Settings
              </NavLink>
            </nav>
          </div>

          {/* Sidebar bottom card */}
          <div className="m-4 rounded-2xl border border-violet-500/20 bg-gradient-to-br from-violet-500/10 to-cyan-500/5 p-4">
            <div className="mb-3 flex items-center gap-2">
              <ShieldCheck className="text-violet-500" size={20} />
              <span className="text-sm font-semibold">Account protected</span>
            </div>
            <p className="mb-3 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
              Your account security is looking good. Keep your credentials safe.
            </p>
            <NavLink
              to="/security"
              className="inline-flex items-center gap-1 text-xs font-semibold text-violet-600 dark:text-violet-400"
            >
              Security details <ArrowRight size={13} />
            </NavLink>
          </div>
        </aside>

        {/* Main content */}
        <main className="min-w-0 flex-1">




          {/* Page body */}
          <div className="mx-auto max-w-[1600px] space-y-8 p-5 sm:p-8 lg:p-10">

            {/* Welcome section */}
            <motion.section
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="relative overflow-hidden rounded-3xl border border-violet-500/20 bg-gradient-to-br from-violet-600/10 via-white to-cyan-500/10 p-7 dark:from-violet-600/20 dark:via-[#11172a] dark:to-cyan-500/10 sm:p-9"
            >
              <div className="pointer-events-none absolute -right-20 -top-32 h-72 w-72 rounded-full bg-violet-500/15 blur-[90px]" />
              <div className="pointer-events-none absolute -bottom-32 right-1/3 h-60 w-60 rounded-full bg-cyan-500/10 blur-[80px]" />

              <div className="relative flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
                <div>
                  <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                    <span className="h-2 w-2 rounded-full bg-emerald-500" />
                    Account active
                  </div>

                  <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                    Welcome back, {userName}!
                  </h1>

                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base">
                    Here's what's happening with your account. Manage your
                    profile, monitor your sessions, and keep everything secure.
                  </p>
                </div>

                <div className="flex w-full flex-col items-stretch gap-3 sm:w-48 sm:shrink-0">
                    <NavLink
                      to="/dashboard/profile"
                      className="w-full"
                    >
                      <div className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-4 text-sm font-semibold text-white shadow-lg shadow-violet-500/20 transition hover:-translate-y-0.5 hover:shadow-violet-500/30">
                        Manage Profile <ArrowUpRight size={17} />
                      </div>
                    </NavLink>

                    <div 
                    onClick={
                      accessAPI
                    }
                    className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-4 text-sm font-semibold text-white shadow-lg shadow-violet-500/20 transition hover:-translate-y-0.5 hover:shadow-violet-500/30">
                      {apiLoding?(
                          <Spinner />
                      ):
                        "Access APIs"
                      }
                    </div>
                </div>
              </div>
            </motion.section>

            {/* Statistics */}
            <section>
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-bold">Account Overview</h2>
                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                    A quick look at your account activity
                  </p>
                </div>
                <span className="hidden items-center gap-2 text-xs text-slate-500 sm:flex">
                  <CalendarDays size={14} />
                  Last 30 days
                </span>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {stats.map((stat, index) => {
                  const Icon = stat.icon;

                  return (
                    <motion.div
                      key={stat.title}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.08 }}
                      className="group rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-1 hover:border-violet-500/30 hover:shadow-xl hover:shadow-violet-500/5 dark:border-white/10 dark:bg-white/[0.03] dark:hover:bg-white/[0.05]"
                    >
                      <div className="mb-5 flex items-center justify-between">
                        <div className={`rounded-xl p-3 ${stat.bg}`}>
                          <Icon className={stat.color} size={21} />
                        </div>
                        <ArrowUpRight
                          size={17}
                          className="text-slate-400 transition group-hover:text-violet-500"
                        />
                      </div>

                      <p className="text-sm text-slate-500 dark:text-slate-400">
                        {stat.title}
                      </p>
                      <h3 className="mt-2 text-2xl font-bold tracking-tight">
                        {stat.value}
                      </h3>
                      <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                        {stat.subtitle}
                      </p>
                      <div className="mt-4 inline-flex rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600 dark:bg-white/5 dark:text-slate-300">
                        {stat.trend}
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </section>

            {/* Main dashboard grid */}
            <div className="grid gap-6 xl:grid-cols-3">

              {/* Recent activity */}
              <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-white/[0.03] xl:col-span-2">
                <div className="mb-6 flex items-center justify-between">
                  <div>
                    <h2 className="font-bold">Recent Login Activity</h2>
                    <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                      Devices that recently accessed your account
                    </p>
                  </div>
                  <NavLink
                    to="/sessions"
                    className="hidden items-center gap-1 text-sm font-semibold text-violet-600 hover:text-violet-500 dark:text-violet-400 sm:flex"
                  >
                    View all <ArrowRight size={15} />
                  </NavLink>
                </div>

                <div className="space-y-5">
                  {activities.map((activity, index) => {
                    const Icon = activity.icon;

                    return (
                      <div
                        key={index}
                        className="flex items-start gap-4 border-b border-slate-100 pb-5 last:border-0 last:pb-0 dark:border-white/[0.07]"
                      >
                        <div className="rounded-xl bg-slate-100 p-3 dark:bg-white/5">
                          <Icon size={20} className="text-violet-500" />
                        </div>

                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="text-sm font-semibold">
                              {activity.device}
                            </h3>
                            {activity.current && (
                              <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
                                Current
                              </span>
                            )}
                          </div>

                          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                            {activity.browser}
                          </p>

                          <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
                            <span className="flex items-center gap-1">
                              <MapPin size={12} />
                              {activity.location}
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock3 size={12} />
                              {activity.time}
                            </span>
                          </div>
                        </div>

                        <CheckCircle2
                          size={18}
                          className="shrink-0 text-emerald-500"
                        />
                      </div>
                    );
                  })}
                </div>

                <NavLink
                  to="/sessions"
                  className="mt-6 flex items-center justify-center gap-2 rounded-xl border border-slate-200 py-3 text-sm font-semibold transition hover:border-violet-500/40 hover:bg-violet-500/5 dark:border-white/10 dark:hover:bg-white/5 sm:hidden"
                >
                  View all sessions <ArrowRight size={15} />
                </NavLink>
              </section>

              {/* Security status */}
              <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-white/[0.03]">
                <div className="mb-6">
                  <h2 className="font-bold">Security Overview</h2>
                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                    Your account protection
                  </p>
                </div>

                <div className="mb-6 flex items-center justify-center">
                  <div className="relative flex h-36 w-36 items-center justify-center rounded-full border-[10px] border-violet-500/15">
                    <div className="absolute inset-[-10px] rounded-full border-[10px] border-transparent border-t-violet-500 border-r-cyan-500 rotate-[35deg]" />
                    <div className="text-center">
                      <p className="text-3xl font-bold">92%</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Security score
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <CheckCircle2 size={18} className="text-emerald-500" />
                      <span className="text-sm">Email verified</span>
                    </div>
                    <span className="text-xs font-medium text-emerald-500">
                      Verified
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <CheckCircle2 size={18} className="text-emerald-500" />
                      <span className="text-sm">Password protected</span>
                    </div>
                    <span className="text-xs font-medium text-emerald-500">
                      Active
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <AlertCircle size={18} className="text-amber-500" />
                      <span className="text-sm">Two-factor auth</span>
                    </div>
                    <span className="text-xs font-medium text-amber-500">
                      Not enabled
                    </span>
                  </div>
                </div>

                <NavLink
                  to="/security"
                  className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 py-3 text-sm font-semibold text-white transition hover:opacity-90"
                >
                  Improve Security <ArrowRight size={16} />
                </NavLink>
              </section>
            </div>

            {/* Quick actions */}
            <section>
              <div className="mb-5">
                <h2 className="text-lg font-bold">Quick Actions</h2>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                  Manage your account with ease
                </p>
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                {quickActions.map((action, index) => {
                  const Icon = action.icon;

                  return (
                    <motion.div
                      key={action.title}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <NavLink
                        to={action.to}
                        className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-1 hover:border-violet-500/30 hover:shadow-lg hover:shadow-violet-500/5 dark:border-white/10 dark:bg-white/[0.03] dark:hover:bg-white/[0.05]"
                      >
                        <div className={`rounded-xl p-3 ${action.bg}`}>
                          <Icon className={action.color} size={22} />
                        </div>

                        <div className="min-w-0 flex-1">
                          <h3 className="text-sm font-semibold">
                            {action.title}
                          </h3>
                          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                            {action.description}
                          </p>
                        </div>

                        <ChevronRight
                          size={18}
                          className="shrink-0 text-slate-400 transition group-hover:translate-x-1 group-hover:text-violet-500"
                        />
                      </NavLink>
                    </motion.div>
                  );
                })}
              </div>
            </section>

            {/* Footer */}
            <footer className="flex flex-col items-center justify-between gap-3 border-t border-slate-200 pt-6 text-xs text-slate-500 dark:border-white/10 dark:text-slate-500 sm:flex-row">
              <p>© 2026 Authly. All rights reserved.</p>
              <div className="flex items-center gap-5">
                <NavLink to="/privacy" className="hover:text-violet-500">
                  Privacy
                </NavLink>
                <NavLink to="/terms" className="hover:text-violet-500">
                  Terms
                </NavLink>
                <NavLink to="/help" className="hover:text-violet-500">
                  Help Center
                </NavLink>
              </div>
            </footer>

          </div>
        </main>
      </div>
    </div>
  );
};

export default UserHome;

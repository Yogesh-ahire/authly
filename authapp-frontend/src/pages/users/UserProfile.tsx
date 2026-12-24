
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  UserRound,
  Mail,
  ShieldCheck,
  Shield,
  CalendarDays,
  Pencil,
  Check,
  X,
  LockKeyhole,
  AlertCircle,
  CheckCircle2,
  ArrowRight,
  Fingerprint,
} from "lucide-react";

import useAuth from "@/auth/store";

interface ProfileForm {
  name: string;
}

function UserProfile() {
  const user = useAuth((state) => state.user);

  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState<ProfileForm>({
    name: user?.name ?? "",
  });

  const [savedName, setSavedName] = useState(user?.name ?? "");
  const [nameError, setNameError] = useState("");

  // Keep local state synchronized if authenticated user data changes.
  useEffect(() => {
    const currentName = user?.name ?? "";
    setSavedName(currentName);
    setFormData({ name: currentName });
  }, [user?.name]);

  const displayName = savedName || "User";
  const initials = displayName
    .trim()
    .split(/\s+/)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const provider = user?.provider ?? "LOCAL";
  const isEnabled = user?.enabled ?? true;

  const handleNameChange = (value: string) => {
    setFormData({ name: value });
    if (nameError) setNameError("");
  };

  const handleCancel = () => {
    setFormData({ name: savedName });
    setNameError("");
    setIsEditing(false);
  };

  const handleSave = async () => {
    const trimmedName = formData.name.trim();

    if (!trimmedName) {
      setNameError("Full name is required.");
      return;
    }

    if (trimmedName.length < 2) {
      setNameError("Name must contain at least 2 characters.");
      return;
    }

    if (trimmedName.length > 60) {
      setNameError("Name cannot exceed 60 characters.");
      return;
    }

    try {
      setLoading(true);

      // TODO: Connect your update-profile API here.
      // Do not treat this local update as a database update.
      setSavedName(trimmedName);
      setFormData({ name: trimmedName });
      setIsEditing(false);

    } catch (error) {
      console.error("Profile update failed:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8 text-slate-900 dark:bg-[#080b16] dark:text-white sm:px-6 lg:px-10">

      <div className="mx-auto max-w-6xl space-y-8">

        {/* Page heading */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
            <span>Dashboard</span>
            <ArrowRight size={14} />
            <span className="font-medium text-violet-600 dark:text-violet-400">
              My Profile
            </span>
          </div>

          <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
            My Profile
          </h1>

          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400 sm:text-base">
            Manage your personal information and account details.
          </p>
        </motion.div>

        {/* Profile banner */}
        <motion.section
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="relative overflow-hidden rounded-3xl border border-violet-500/20 bg-gradient-to-br from-violet-600/10 via-white to-cyan-500/10 p-6 dark:from-violet-600/20 dark:via-[#11172a] dark:to-cyan-500/10 sm:p-8"
        >
          <div className="pointer-events-none absolute -right-20 -top-32 h-72 w-72 rounded-full bg-violet-500/15 blur-[90px]" />

          <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center">

            {/* Avatar */}
            <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-3xl bg-gradient-to-br from-violet-600 to-cyan-500 text-3xl font-bold text-white shadow-xl shadow-violet-500/20 ring-4 ring-white/50 dark:ring-white/10">
              {initials || "U"}
            </div>

            {/* User information */}
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-3">
                <h2 className="text-2xl font-bold tracking-tight">
                  {displayName}
                </h2>

                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                    isEnabled
                      ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                      : "bg-red-500/10 text-red-600 dark:text-red-400"
                  }`}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-current" />
                  {isEnabled ? "Active Account" : "Disabled"}
                </span>
              </div>

              <p className="mt-2 break-all text-sm text-slate-600 dark:text-slate-400">
                {user?.email ?? "No email available"}
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-slate-500 dark:text-slate-400">
                <span className="flex items-center gap-1.5">
                  <ShieldCheck size={14} className="text-violet-500" />
                  {provider} Account
                </span>

                <span className="flex items-center gap-1.5">
                  <Fingerprint size={14} className="text-cyan-500" />
                  Authly Member
                </span>
              </div>
            </div>

            {!isEditing && (
              <button
                onClick={() => setIsEditing(true)}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-500/20 transition hover:-translate-y-0.5 hover:shadow-violet-500/30"
              >
                <Pencil size={16} />
                Edit Profile
              </button>
            )}
          </div>
        </motion.section>

        {/* Main content */}
        <div className="grid gap-6 lg:grid-cols-3">

          {/* Profile information */}
          <motion.section
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-white/[0.03] lg:col-span-2"
          >
            <div className="mb-7 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold">
                  Personal Information
                </h3>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                  Your basic account information
                </p>
              </div>

              <div className="rounded-xl bg-violet-500/10 p-3">
                <UserRound className="text-violet-500" size={21} />
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">

              {/* Full name */}
              <div className="space-y-2">
                <label
                  htmlFor="fullName"
                  className="text-sm font-medium text-slate-600 dark:text-slate-300"
                >
                  Full Name
                </label>

                <div className="relative">
                  <UserRound
                    size={17}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    id="fullName"
                    type="text"
                    value={isEditing ? formData.name : savedName}
                    readOnly={!isEditing}
                    onChange={(e) => handleNameChange(e.target.value)}
                    placeholder="Enter your full name"
                    className={`w-full rounded-xl border bg-slate-50 py-3 pl-11 pr-4 text-sm outline-none transition dark:bg-white/[0.03] ${
                      isEditing
                        ? "border-violet-500/50 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/10"
                        : "border-slate-200 dark:border-white/10"
                    }`}
                  />
                </div>

                {isEditing && nameError && (
                  <p className="flex items-center gap-1.5 text-xs text-red-500">
                    <AlertCircle size={13} />
                    {nameError}
                  </p>
                )}
              </div>

              {/* Email */}
              <div className="space-y-2">
                <label
                  htmlFor="email"
                  className="text-sm font-medium text-slate-600 dark:text-slate-300"
                >
                  Email Address
                </label>

                <div className="relative">
                  <Mail
                    size={17}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    id="email"
                    type="email"
                    value={user?.email ?? ""}
                    readOnly
                    className="w-full cursor-not-allowed rounded-xl border border-slate-200 bg-slate-100 py-3 pl-11 pr-4 text-sm text-slate-500 outline-none dark:border-white/10 dark:bg-white/[0.02] dark:text-slate-400"
                  />
                </div>

                <p className="text-xs text-slate-400">
                  Email cannot be changed here.
                </p>
              </div>

              {/* Provider */}
              <div className="space-y-2">
                <label
                  htmlFor="provider"
                  className="text-sm font-medium text-slate-600 dark:text-slate-300"
                >
                  Authentication Provider
                </label>

                <div className="relative">
                  <Shield
                    size={17}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    id="provider"
                    value={provider}
                    readOnly
                    className="w-full cursor-not-allowed rounded-xl border border-slate-200 bg-slate-100 py-3 pl-11 pr-4 text-sm text-slate-500 outline-none dark:border-white/10 dark:bg-white/[0.02] dark:text-slate-400"
                  />
                </div>
              </div>

              {/* Account status */}
              <div className="space-y-2">
                <label
                  htmlFor="accountStatus"
                  className="text-sm font-medium text-slate-600 dark:text-slate-300"
                >
                  Account Status
                </label>

                <div className="relative">
                  <CheckCircle2
                    size={17}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-emerald-500"
                  />

                  <input
                    id="accountStatus"
                    value={isEnabled ? "Active" : "Disabled"}
                    readOnly
                    className="w-full cursor-not-allowed rounded-xl border border-slate-200 bg-slate-100 py-3 pl-11 pr-4 text-sm text-slate-500 outline-none dark:border-white/10 dark:bg-white/[0.02] dark:text-slate-400"
                  />
                </div>
              </div>
            </div>

            {/* Edit actions */}
            {isEditing && (
              <div className="mt-8 flex flex-col-reverse gap-3 border-t border-slate-200 pt-6 dark:border-white/10 sm:flex-row sm:justify-end">
                <button
                  onClick={handleCancel}
                  disabled={loading}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold transition hover:bg-slate-100 disabled:opacity-50 dark:border-white/10 dark:hover:bg-white/5"
                >
                  <X size={16} />
                  Cancel
                </button>

                <button
                  onClick={handleSave}
                  disabled={loading}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-500/20 transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <Check size={16} />
                  {loading ? "Saving..." : "Save Changes"}
                </button>
              </div>
            )}
          </motion.section>

          {/* Account information */}
          <motion.section
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-6"
          >
            {/* Account security card */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-white/[0.03]">
              <div className="mb-5 flex items-center gap-3">
                <div className="rounded-xl bg-emerald-500/10 p-3">
                  <ShieldCheck className="text-emerald-500" size={21} />
                </div>

                <div>
                  <h3 className="font-bold">Account Security</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Security settings
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-4">
                <div className="flex items-center gap-2 text-sm font-semibold text-emerald-600 dark:text-emerald-400">
                  <CheckCircle2 size={17} />
                  Account protected
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  Your account is currently active. Review your security
                  settings regularly.
                </p>
              </div>

              <button
                onClick={() => {
                  window.location.href = "/security";
                }}
                className="mt-5 flex w-full items-center justify-between rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold transition hover:border-violet-500/40 hover:bg-violet-500/5 dark:border-white/10 dark:hover:bg-white/5"
              >
                Security Settings
                <ArrowRight size={16} className="text-violet-500" />
              </button>
            </div>

            {/* Account settings */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-white/[0.03]">
              <h3 className="font-bold">Account Settings</h3>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Manage your account preferences
              </p>

              <div className="mt-5 space-y-4">
                <button
                  onClick={() => {
                    window.location.href = "/change-password";
                  }}
                  className="flex w-full items-center gap-3 text-left"
                >
                  <div className="rounded-lg bg-violet-500/10 p-2.5">
                    <LockKeyhole size={17} className="text-violet-500" />
                  </div>

                  <div className="flex-1">
                    <p className="text-sm font-semibold">Change Password</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Update your password
                    </p>
                  </div>

                  <ArrowRight size={16} className="text-slate-400" />
                </button>

                <div className="flex items-center gap-3 border-t border-slate-100 pt-4 dark:border-white/10">
                  <div className="rounded-lg bg-cyan-500/10 p-2.5">
                    <CalendarDays size={17} className="text-cyan-500" />
                  </div>

                  <div>
                    <p className="text-sm font-semibold">Member Since</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Account information
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.section>
        </div>

        {/* Footer information */}
        <div className="flex flex-col items-center justify-between gap-2 border-t border-slate-200 pt-6 text-xs text-slate-500 dark:border-white/10 sm:flex-row">
          <p>© 2026 Authly. All rights reserved.</p>
          <p>Account information and preferences</p>
        </div>
      </div>
    </div>
  );
}

export default UserProfile;

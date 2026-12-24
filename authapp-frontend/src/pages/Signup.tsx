
import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  LockKeyhole,
  Fingerprint,
  Eye,
  EyeOff,
  KeyRound,
  Sparkles,
  CheckCircle2,
  Lock,
  Mail,
  UserRound,
} from "lucide-react";

import axios from "axios";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { NavLink } from "react-router";

import type RegisterData from "@/models/RegisterData";
import { registerUser } from "@/services/AuthService";
import { useNavigate } from "react-router";
import toast from "react-hot-toast";

function Signup() {
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [emailError, setEmailError] = useState<string>("");
  const [passwordError, setPasswordError] = useState<string>("");

  const shouldReduceMotion = useReducedMotion();
  const navigate = useNavigate();


  const passwordRules = [
    {
      label: "At least 8 characters",
      test: (value: string) => value.length >= 8,
    },
    {
      label: "One uppercase letter (A-Z)",
      test: (value: string) => /[A-Z]/.test(value),
    },
    {
      label: "One lowercase letter (a-z)",
      test: (value: string) => /[a-z]/.test(value),
    },
    {
      label: "One number (0-9)",
      test: (value: string) => /[0-9]/.test(value),
    },
    {
      label: "One special character (!@#$...)",
      test: (value: string) => /[^A-Za-z0-9\s]/.test(value),
    },
  ];

  const isPasswordValid = passwordRules.every((rule) =>
    rule.test(password)
  );


  const reveal = shouldReduceMotion
    ? {}
    : {
      initial: { opacity: 0, y: 20 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.65, ease: "easeOut" as const },
    };

  const clearform = () =>{
        setName("");
        setEmail("");
        setPassword("");
        setEmailError("");
        setPasswordError("");
        setShowPassword(false);
  } 

  const handleSignup = async (
    event: React.SubmitEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    // Validate name
    if (!name.trim()) {
      toast.error("Name is required!");
      return;
    }

    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email.trim())) {
      setEmailError("Invalid email address");
      toast.error("Please enter a valid email address!");
      return;
    }

    // Validate password
    if (!isPasswordValid) {
      setPasswordError("Please satisfy all password requirements.");
      toast.error("Please enter a valid password!");
      return;
    }

    // Prepare registration data
    const registerData: RegisterData = {
      name: name.trim(),
      email: email.trim(),
      password,
    };

    try {
      setLoading(true);

      const response = await registerUser(registerData);

      console.log("Registration successful:", response);

      toast.success("Account created successfully!");

      // Reset form
      clearform();

      // Navigate to login
      navigate("/login");

    } catch (error) {
    console.error("Registration failed:", error);

    if (axios.isAxiosError(error)) {
      const message =
        error.response?.data?.message ||
        "Error in registering the user!";

      toast.error(message);
    } else {
      toast.error("Something went wrong. Please try again!");
    }

  } finally {
    setLoading(false);
  }
};



  const handleGoogleSignup = () => {
    // Connect your Spring Security OAuth2 Google endpoint.
    // Example:
    // window.location.href =
    //   "http://localhost:8080/oauth2/authorization/google";
  };

  const handleGithubSignup = () => {
    // Connect your Spring Security OAuth2 GitHub endpoint.
    // Example:
    // window.location.href =
    //   "http://localhost:8080/oauth2/authorization/github";
  };

  return (
    <main className="relative flex min-h-[calc(100svh-88px)] overflow-hidden bg-background text-foreground">

      {/* =========================================
          BACKGROUND EFFECTS
      ========================================= */}

      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-40 top-10 h-[450px] w-[450px] rounded-full bg-violet-500/[0.08] blur-[130px]" />

        <div className="absolute -right-40 bottom-0 h-[450px] w-[450px] rounded-full bg-cyan-500/[0.08] blur-[130px]" />

        <div
          className="absolute inset-0 opacity-[0.025] dark:opacity-[0.045]"
          style={{
            backgroundImage:
              "linear-gradient(hsl(var(--foreground)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />
      </div>

      {/* =========================================
          LEFT BRANDING PANEL
      ========================================= */}

      <section className="relative hidden w-1/2 flex-col justify-between overflow-hidden border-r border-border/70 bg-muted/20 px-12 py-10 lg:flex xl:px-20">

        {/* Ambient glow */}

        <div className="absolute -left-32 top-20 h-96 w-96 rounded-full bg-violet-500/10 blur-[110px]" />

        <div className="absolute -bottom-32 right-0 h-96 w-96 rounded-full bg-cyan-500/10 blur-[110px]" />

        {/* Main content */}

        <div className="relative z-10 mx-auto w-full max-w-lg">

          <motion.div {...reveal}>

            <div className="inline-flex items-center gap-2 rounded-full border border-violet-500/20 bg-violet-500/[0.06] px-4 py-2 text-[10px] font-bold tracking-[0.18em] text-violet-600 dark:text-violet-300">
              <Sparkles className="h-3.5 w-3.5" />
              CREATE YOUR SECURE IDENTITY
            </div>

            <h1 className="mt-7 text-5xl font-bold leading-[1.12] tracking-[-0.055em] xl:text-6xl">
              Your journey to

              <br />

              <span className="bg-gradient-to-r from-violet-500 via-purple-500 to-cyan-500 bg-clip-text text-transparent">
                secure access.
              </span>
            </h1>

            <p className="mt-6 max-w-md text-base leading-8 text-muted-foreground">
              Create your account and experience a secure,
              seamless and controlled authentication
              environment built around your digital identity.
            </p>

          </motion.div>

          {/* Animated security illustration */}

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="relative mx-auto mt-8 flex h-[245px] items-center justify-center"
          >

            {/* Rotating rings */}

            <motion.div
              animate={shouldReduceMotion ? {} : { rotate: 360 }}
              transition={{
                duration: 35,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute h-[220px] w-[220px] rounded-full border border-dashed border-violet-500/30"
            />

            <motion.div
              animate={shouldReduceMotion ? {} : { rotate: -360 }}
              transition={{
                duration: 45,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute h-[175px] w-[175px] rounded-full border border-cyan-500/20"
            />

            <div className="absolute h-36 w-36 rounded-full bg-violet-500/20 blur-[55px]" />

            {/* Main shield */}

            <motion.div
              animate={shouldReduceMotion ? {} : { y: [0, -10, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="relative z-10 flex h-28 w-28 items-center justify-center rounded-[30px] border border-violet-500/30 bg-gradient-to-br from-violet-500/15 to-cyan-500/10 shadow-2xl shadow-violet-500/20 backdrop-blur-xl"
            >
              <ShieldCheck className="h-14 w-14 text-violet-500" />

              <div className="absolute -right-3 -top-3 rounded-xl border border-emerald-500/30 bg-background p-2 text-emerald-500 shadow-lg">
                <CheckCircle2 className="h-5 w-5" />
              </div>
            </motion.div>

            {/* Floating elements */}

            <motion.div
              animate={
                shouldReduceMotion
                  ? {}
                  : { x: [0, 5, 0], y: [0, -8, 0] }
              }
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute left-2 top-10 rounded-xl border border-border bg-card/90 p-3 shadow-lg backdrop-blur-xl"
            >
              <Fingerprint className="h-6 w-6 text-cyan-500" />
            </motion.div>

            <motion.div
              animate={
                shouldReduceMotion
                  ? {}
                  : { x: [0, -5, 0], y: [0, 8, 0] }
              }
              transition={{ duration: 5, repeat: Infinity }}
              className="absolute bottom-8 right-2 rounded-xl border border-border bg-card/90 p-3 shadow-lg backdrop-blur-xl"
            >
              <LockKeyhole className="h-6 w-6 text-violet-500" />
            </motion.div>

            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-border bg-card/80 px-4 py-2 text-[10px] font-semibold tracking-widest text-muted-foreground backdrop-blur-xl">
              IDENTITY · SECURITY · TRUST
            </div>

          </motion.div>

          {/* Security features */}

          <motion.div
            {...reveal}
            className="mt-7 grid grid-cols-3 gap-3"
          >
            {[
              {
                icon: ShieldCheck,
                title: "Secure",
                subtitle: "Registration",
              },
              {
                icon: KeyRound,
                title: "Protected",
                subtitle: "Credentials",
              },
              {
                icon: Lock,
                title: "Controlled",
                subtitle: "Access",
              },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="rounded-xl border border-border/70 bg-card/50 p-3 backdrop-blur-xl"
                >
                  <Icon className="mb-3 h-5 w-5 text-violet-500" />

                  <p className="text-xs font-bold">
                    {item.title}
                  </p>

                  <p className="mt-1 text-[9px] text-muted-foreground">
                    {item.subtitle}
                  </p>
                </div>
              );
            })}
          </motion.div>

        </div>

        {/* Footer */}

        <div className="relative z-10 flex items-center justify-between text-[10px] text-muted-foreground">
          <span>© {new Date().getFullYear()} Authly. All rights reserved.</span>

          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Identity protection
          </span>
        </div>

      </section>

      {/* =========================================
          RIGHT SIGNUP PANEL
      ========================================= */}

      <section className="relative flex min-h-full w-full items-center justify-center px-5 py-10 sm:px-10 lg:w-1/2 lg:px-12">

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.15 }}
          className="w-full max-w-[430px]"
        >

          {/* Signup heading */}

          <div className="mb-7">

            <div className="mb-4 inline-flex items-center gap-2 text-[10px] font-bold tracking-[0.2em] text-violet-600 dark:text-violet-300">
              <Sparkles className="h-3.5 w-3.5" />
              GET STARTED
            </div>

            <h2 className="text-4xl font-bold tracking-[-0.05em] sm:text-[42px]">
              Create your
              <br />

              <span className="bg-gradient-to-r from-violet-500 to-cyan-500 bg-clip-text text-transparent">
                account.
              </span>
            </h2>

            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              Join us and get started with a secure
              authentication experience.
            </p>

          </div>

          {/* Social signup */}

          <div className="grid grid-cols-2 gap-3">

            <Button
              type="button"
              variant="outline"
              onClick={handleGoogleSignup}
              className="h-11 gap-2 rounded-xl border-border bg-card/50 font-semibold hover:border-violet-500/40 hover:bg-muted"
            >
              {/* Google logo */}

              <svg
                viewBox="0 0 48 48"
                className="h-[18px] w-[18px]"
                aria-hidden="true"
              >
                <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5Z" />
                <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.75 7.18l7.73 6C44.42 38.05 46.98 31.8 46.98 24.55Z" />
                <path fill="#FBBC05" d="M10.53 28.59A14.4 14.4 0 0 1 9.75 24c0-1.6.28-3.14.78-4.59l-7.98-6.19A23.92 23.92 0 0 0 0 24c0 3.87.93 7.53 2.56 10.78l7.97-6.19Z" />
                <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.91-5.8l-7.73-6c-2.14 1.45-4.89 2.3-8.18 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.97 6.19C6.51 42.62 14.62 48 24 48Z" />
              </svg>

              Google
            </Button>

            <Button
              type="button"
              variant="outline"
              onClick={handleGithubSignup}
              className="h-11 gap-2 rounded-xl border-border bg-card/50 font-semibold hover:border-violet-500/40 hover:bg-muted"
            >
              {/* GitHub logo */}

              <svg
                viewBox="0 0 24 24"
                className="h-[18px] w-[18px] fill-current"
                aria-hidden="true"
              >
                <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.54v-1.9c-3.1.68-3.76-1.32-3.76-1.32-.5-1.3-1.23-1.65-1.23-1.65-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15.99 1.7 2.6 1.21 3.23.92.1-.72.39-1.21.7-1.49-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.11-1.44 3.05-1.15 3.05-1.15.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.29-2.61 5.23-5.1 5.51.4.35.75 1.02.75 2.06v3.05c0 .3.2.65.76.54A11.1 11.1 0 0 0 12 .9Z" />
              </svg>

              GitHub
            </Button>

          </div>

          {/* Separator */}

          <div className="my-6 flex items-center gap-4">
            <div className="h-px flex-1 bg-border" />

            <span className="text-[10px] font-semibold tracking-wider text-muted-foreground">
              OR SIGN UP WITH EMAIL
            </span>

            <div className="h-px flex-1 bg-border" />
          </div>

          {/* Signup form */}

          <form onSubmit={handleSignup} className="space-y-4">

            <div className="flex justify-end">
             <span
             onClick={clearform}
              className="font-bold text-violet-600 transition hover:text-violet-500 dark:text-violet-300 cursor-pointer"
            >
              Clear Form
            </span>
 
              </div> 
            {/* Name */}

            <div className="space-y-2">
              <Label htmlFor="name" className="text-xs font-bold">
                Full name
              </Label>

              <div className="group relative">
                <UserRound className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground transition group-focus-within:text-violet-500" />

                <Input
                  id="name"
                  type="text"
                  placeholder="Enter your full name"
                  autoComplete="name"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  className="h-11 rounded-xl border-border bg-card/50 pl-11 text-sm transition-all placeholder:text-muted-foreground/60 focus-visible:border-violet-500 focus-visible:ring-violet-500/20"
                />
              </div>
            </div>


            {/* Email */}
            <div className="space-y-2">
              <Label htmlFor="email" className="text-xs font-bold">
                Email address
              </Label>

              <div className="group relative">
                <Mail className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground transition group-focus-within:text-violet-500" />

                <Input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  autoComplete="email"
                  value={email}
                  onChange={(event) => {
                    const value = event.target.value;
                    setEmail(value);

                    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

                    if (!value) {
                      setEmailError("");
                    } else if (!emailRegex.test(value)) {
                      setEmailError("Invalid email address");
                    } else {
                      setEmailError("");
                    }
                  }}
                  aria-invalid={!!emailError}
                  className={`h-11 rounded-xl border bg-card/50 pl-11 text-sm transition-all placeholder:text-muted-foreground/60 focus-visible:ring-violet-500/20 ${emailError
                    ? "border-red-500 focus-visible:border-red-500"
                    : "border-border focus-visible:border-violet-500"
                    }`}
                />
              </div>

              {emailError && (
                <p className="text-xs font-medium text-red-500">
                  {emailError}
                </p>
              )}
            </div>


            {/* Password */}

            <div className="space-y-2">
              <Label htmlFor="password" className="text-xs font-bold">
                Password
              </Label>

              <div className="group relative">
                <LockKeyhole className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground transition group-focus-within:text-violet-500" />

                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Create a strong password"
                  autoComplete="new-password"
                  value={password}
                  onChange={(event) => {
                    const value = event.target.value;
                    setPassword(value);

                    const valid = passwordRules.every((rule) =>
                      rule.test(value)
                    );

                    setPasswordError(
                      value && !valid
                        ? "Password does not meet all requirements"
                        : ""
                    );
                  }}
                  aria-invalid={!!passwordError}
                  className={`[&::-ms-reveal]:hidden h-11 rounded-xl border bg-card/50 pl-11 pr-12 text-sm transition-all placeholder:text-muted-foreground/60 focus-visible:ring-violet-500/20 ${passwordError
                    ? "border-red-500 focus-visible:border-red-500"
                    : "border-border focus-visible:border-violet-500"
                    }`}
                />

                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground transition hover:text-violet-500"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>

              {/* Show requirements only while password is incomplete */}

              {!isPasswordValid && (
                <div className="space-y-1.5 rounded-lg border border-border/70 bg-muted/30 p-3">
                  <p className="mb-2 text-[11px] font-semibold text-muted-foreground">
                    Password must contain:
                  </p>

                  {passwordRules.map((rule) => {
                    const valid = rule.test(password);

                    return (
                      <div
                        key={rule.label}
                        className={`flex items-center gap-2 text-[11px] ${valid ? "text-emerald-500" : "text-muted-foreground"
                          }`}
                      >
                        <CheckCircle2
                          className={`h-3.5 w-3.5 ${valid
                            ? "text-emerald-500"
                            : "text-muted-foreground/50"
                            }`}
                        />

                        {rule.label}
                      </div>
                    );
                  })}
                </div>
              )}

              {passwordError && (
                <p className="text-xs font-medium text-red-500">
                  {passwordError}
                </p>
              )}
            </div>


            {/* Submit */}

            <Button
              type="submit"
              disabled={
                loading ||
                !name.trim() ||
                !email.trim() ||
                !!emailError ||
                !isPasswordValid
              }
              className="group mt-2 h-11 w-full rounded-xl bg-gradient-to-r from-violet-600 to-violet-500 font-bold text-white shadow-lg shadow-violet-500/20 transition-all hover:-translate-y-0.5 hover:from-violet-700 hover:to-violet-600 hover:shadow-violet-500/30"
            >
              {loading ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                  Creating account...
                </>
              ) : (
                <>
                  Create account

                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </>
              )}
            </Button>

          </form>

          {/* Login link */}

          <div className="mt-6 text-center">
            <p className="text-sm text-muted-foreground">
              Already have an account?{" "}

              <NavLink
                to="/login"
                className="font-bold text-violet-600 transition hover:text-violet-500 dark:text-violet-300"
              >
                Sign in
                <ArrowUpRight className="ml-0.5 inline h-3.5 w-3.5" />
              </NavLink>
            </p>
          </div>

          {/* Security footer */}

          <div className="mt-7 flex items-center justify-center gap-2 border-t border-border pt-5 text-[10px] font-medium text-muted-foreground">
            <ShieldCheck className="h-4 w-4 text-emerald-500" />

            Your information is protected by secure authentication.
          </div>

        </motion.div>
      </section>

    </main>
  );
}

export default Signup;

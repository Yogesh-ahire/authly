
import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Shield,
  ShieldCheck,
  LockKeyhole,
  Fingerprint,
  KeyRound,
  Globe2,
  RefreshCw,
  Zap,
  Check,
  ChevronRight,
  Database,
  Code2,
  Sparkles,
  Activity,
  Lock,
  Eye,
  Layers3,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const features = [
  {
    icon: KeyRound,
    title: "JWT Authentication",
    description:
      "Secure stateless authentication with signed JSON Web Tokens, token validation and controlled session lifecycles.",
    color: "violet",
    number: "01",
  },
  {
    icon: Globe2,
    title: "OAuth 2.0 Integration",
    description:
      "Enable seamless authentication through trusted identity providers like Google and GitHub.",
    color: "cyan",
    number: "02",
  },
  {
    icon: ShieldCheck,
    title: "Role-Based Access",
    description:
      "Control access to protected resources through user roles, authorities and permission-based security.",
    color: "emerald",
    number: "03",
  },
  {
    icon: RefreshCw,
    title: "Refresh Token Flow",
    description:
      "Maintain secure user sessions with access token renewal and refresh token lifecycle management.",
    color: "orange",
    number: "04",
  },
  {
    icon: LockKeyhole,
    title: "Protected APIs",
    description:
      "Secure REST endpoints through Spring Security filters and request-level authentication.",
    color: "pink",
    number: "05",
  },
  {
    icon: Fingerprint,
    title: "Secure Sessions",
    description:
      "Explore secure cookie handling, token expiration and controlled authentication flows.",
    color: "blue",
    number: "06",
  },
];

const securityLayers = [
  {
    number: "01",
    title: "Authentication",
    description: "Verify user identity.",
    icon: Fingerprint,
  },
  {
    number: "02",
    title: "Token Generation",
    description: "Issue signed JWT tokens.",
    icon: KeyRound,
  },
  {
    number: "03",
    title: "Authorization",
    description: "Validate roles and access.",
    icon: ShieldCheck,
  },
  {
    number: "04",
    title: "Protected Resources",
    description: "Grant authorized access.",
    icon: LockKeyhole,
  },
];

const technologies = [
  "React",
  "TypeScript",
  "Tailwind CSS",
  "Spring Boot",
  "Spring Security",
  "Spring Data JPA",
  "JWT",
  "OAuth 2.0",
  "MySQL",
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 28,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: "easeOut" as const,
    },
  },
};

export default function HomePage() {
  const shouldReduceMotion = useReducedMotion();

  const [activeFeature, setActiveFeature] = useState<number | null>(null);

  const motionProps = shouldReduceMotion
    ? {}
    : {
        initial: "hidden" as const,
        whileInView: "visible" as const,
        viewport: { once: true, amount: 0.15 },
        variants: containerVariants,
      };

  const reveal = shouldReduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 25 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.2 },
        transition: { duration: 0.65, ease: "easeOut" as const },
      };

  return (
    <main className="relative isolate overflow-hidden bg-background text-foreground">

      {/* =========================================
          GLOBAL BACKGROUND EFFECTS
      ========================================= */}

      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-40 top-20 h-[450px] w-[450px] rounded-full bg-violet-500/10 blur-[130px]" />

        <div className="absolute -right-40 top-[700px] h-[450px] w-[450px] rounded-full bg-cyan-500/10 blur-[130px]" />

        <div className="absolute left-1/2 top-[1700px] h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-violet-500/[0.06] blur-[150px]" />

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
          HERO SECTION
      ========================================= */}

      <section className="relative mx-auto grid min-h-[760px] max-w-7xl items-center gap-16 px-5 pb-24 pt-20 sm:px-8 lg:grid-cols-2 lg:gap-10 lg:pb-28 lg:pt-24">

        {/* Hero content */}

        <motion.div
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          className="relative z-10"
        >
          <motion.div variants={fadeUp}>
            <div className="inline-flex items-center gap-2 rounded-full border border-violet-500/20 bg-violet-500/[0.07] px-4 py-2 text-xs font-semibold tracking-wider text-violet-600 dark:text-violet-300">
              <Sparkles className="h-3.5 w-3.5" />

              NEXT-GEN IDENTITY SECURITY

              <span className="ml-1 h-1.5 w-1.5 rounded-full bg-emerald-500" />
            </div>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="mt-8 max-w-2xl text-5xl font-bold leading-[1.08] tracking-[-0.065em] sm:text-6xl lg:text-[4.7rem]"
          >
            Your Identity.

            <br />

            <span className="bg-gradient-to-r from-violet-500 via-purple-500 to-cyan-500 bg-clip-text text-transparent">
              Your Access.
            </span>

            <br />

            Your Control.
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-7 max-w-xl text-base leading-8 text-muted-foreground sm:text-lg"
          >
            Authentication should be seamless. Authorization
            should be precise. Experience a modern approach
            to identity management and secure access control.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-9 flex flex-wrap gap-4"
          >
            <Button
              size="lg"
              className="group h-12 rounded-xl bg-violet-600 px-7 text-white shadow-lg shadow-violet-500/20 hover:bg-violet-700"
              onClick={() => {
                window.location.href = "/register";
              }}
            >
              Get started

              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
            </Button>

            <Button
              size="lg"
              variant="outline"
              className="h-12 rounded-xl px-7"
              onClick={() => {
                document
                  .getElementById("features")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Explore features

              <ArrowRight className="h-4 w-4" />
            </Button>
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs font-medium text-muted-foreground"
          >
            <span className="flex items-center gap-2">
              <Check className="h-4 w-4 text-emerald-500" />
              JWT based security
            </span>

            <span className="flex items-center gap-2">
              <Check className="h-4 w-4 text-emerald-500" />
              OAuth integration
            </span>

            <span className="flex items-center gap-2">
              <Check className="h-4 w-4 text-emerald-500" />
              Role-based access
            </span>
          </motion.div>
        </motion.div>

        {/* Hero security visualization */}

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.9, x: 30 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="relative mx-auto w-full max-w-[570px]"
        >
          {/* Decorative rings */}

          <motion.div
            animate={shouldReduceMotion ? {} : { rotate: 360 }}
            transition={{
              duration: 45,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute inset-[3%] rounded-full border border-dashed border-violet-500/20"
          />

          <motion.div
            animate={shouldReduceMotion ? {} : { rotate: -360 }}
            transition={{
              duration: 65,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute inset-[12%] rounded-full border border-cyan-500/20"
          />

          {/* Main dashboard */}

          <div className="relative z-10 mx-auto w-[92%] rounded-[30px] border border-border/80 bg-card/80 p-3 shadow-2xl shadow-violet-500/10 backdrop-blur-2xl sm:p-5">

            <div className="rounded-[22px] border border-border/70 bg-background p-5 sm:p-7">

              {/* Dashboard header */}

              <div className="flex items-center justify-between border-b border-border pb-5">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-violet-500/10 p-2.5 text-violet-500">
                    <Shield className="h-5 w-5" />
                  </div>

                  <div>
                    <p className="text-sm font-bold">
                      Security Center
                    </p>

                    <p className="text-[10px] text-muted-foreground">
                      Identity management
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/[0.07] px-3 py-1.5 text-[9px] font-bold tracking-wider text-emerald-600 dark:text-emerald-400">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
                  SYSTEM ACTIVE
                </div>
              </div>

              {/* Identity card */}

              <div className="mt-6 overflow-hidden rounded-2xl border border-violet-500/20 bg-gradient-to-br from-violet-500/[0.10] via-background to-cyan-500/[0.08] p-5">

                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-[10px] font-semibold tracking-[0.18em] text-muted-foreground">
                      AUTHENTICATION STATUS
                    </p>

                    <h3 className="mt-3 text-2xl font-bold tracking-tight">
                      Identity verified
                    </h3>

                    <p className="mt-2 text-xs text-muted-foreground">
                      Your session is ready.
                    </p>
                  </div>

                  <motion.div
                    animate={
                      shouldReduceMotion
                        ? {}
                        : { scale: [1, 1.08, 1] }
                    }
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                    }}
                    className="rounded-2xl bg-violet-500/15 p-3 text-violet-500"
                  >
                    <ShieldCheck className="h-7 w-7" />
                  </motion.div>
                </div>

                <div className="mt-7 flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">
                    Session health
                  </span>

                  <span className="font-bold text-emerald-500">
                    VERIFIED
                  </span>
                </div>

                <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-muted">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: "100%" }}
                    transition={{ duration: 1.5, delay: 0.5 }}
                    className="h-full rounded-full bg-gradient-to-r from-violet-500 to-cyan-400"
                  />
                </div>
              </div>

              {/* Token cards */}

              <div className="mt-4 grid grid-cols-2 gap-3">

                <div className="rounded-xl border border-border bg-muted/30 p-4">
                  <div className="flex items-center justify-between">
                    <KeyRound className="h-4 w-4 text-violet-500" />
                    <span className="text-[9px] font-bold text-muted-foreground">
                      JWT
                    </span>
                  </div>

                  <p className="mt-4 text-sm font-bold">
                    Access token
                  </p>

                  <p className="mt-1 text-[10px] text-muted-foreground">
                    Identity credential
                  </p>
                </div>

                <div className="rounded-xl border border-border bg-muted/30 p-4">
                  <div className="flex items-center justify-between">
                    <RefreshCw className="h-4 w-4 text-cyan-500" />

                    <span className="text-[9px] font-bold text-muted-foreground">
                      SESSION
                    </span>
                  </div>

                  <p className="mt-4 text-sm font-bold">
                    Refresh flow
                  </p>

                  <p className="mt-1 text-[10px] text-muted-foreground">
                    Token renewal
                  </p>
                </div>

              </div>

              {/* Access pipeline */}

              <div className="mt-4 rounded-xl border border-border p-4">
                <div className="flex items-center justify-between">
                  <p className="text-[10px] font-bold tracking-wider text-muted-foreground">
                    ACCESS PIPELINE
                  </p>

                  <Activity className="h-4 w-4 text-emerald-500" />
                </div>

                <div className="mt-4 flex items-center justify-between gap-2">

                  {["CLIENT", "JWT", "SECURITY", "API"].map(
                    (item, index) => (
                      <div
                        key={item}
                        className="flex items-center gap-1.5"
                      >
                        <div className="rounded-md border border-violet-500/20 bg-violet-500/[0.07] px-2 py-2 text-[8px] font-bold text-violet-600 dark:text-violet-300">
                          {item}
                        </div>

                        {index !== 3 && (
                          <ChevronRight className="h-3 w-3 text-muted-foreground" />
                        )}
                      </div>
                    )
                  )}

                </div>
              </div>

            </div>
          </div>

          {/* Floating cards */}

          <motion.div
            animate={
              shouldReduceMotion ? {} : { y: [0, -10, 0] }
            }
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute -right-1 top-[15%] z-20 hidden rounded-xl border border-border bg-card/95 p-3 shadow-xl backdrop-blur-xl sm:block"
          >
            <div className="flex items-center gap-2">
              <div className="rounded-lg bg-emerald-500/10 p-2 text-emerald-500">
                <Check className="h-4 w-4" />
              </div>

              <div>
                <p className="text-[10px] font-bold">
                  Access granted
                </p>

                <p className="text-[9px] text-muted-foreground">
                  Request authorized
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            animate={
              shouldReduceMotion ? {} : { y: [0, 10, 0] }
            }
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute -left-4 bottom-[15%] z-20 hidden rounded-xl border border-border bg-card/95 p-3 shadow-xl backdrop-blur-xl sm:block"
          >
            <div className="flex items-center gap-2">
              <div className="rounded-lg bg-violet-500/10 p-2 text-violet-500">
                <Lock className="h-4 w-4" />
              </div>

              <div>
                <p className="text-[10px] font-bold">
                  Protected API
                </p>

                <p className="text-[9px] text-muted-foreground">
                  JWT validated
                </p>
              </div>
            </div>
          </motion.div>

        </motion.div>
      </section>

      {/* =========================================
          TRUST / TECHNOLOGY STRIP
      ========================================= */}

      <section className="border-y border-border/70 bg-muted/20">
        <div className="mx-auto max-w-7xl px-5 py-9 sm:px-8">

          <p className="text-center text-[10px] font-bold tracking-[0.22em] text-muted-foreground">
            POWERED BY MODERN TECHNOLOGIES
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-x-10 gap-y-5">
            {[
              ["React", Code2],
              ["Spring Boot", Layers3],
              ["JWT", KeyRound],
              ["OAuth 2.0", Globe2],
              ["MySQL", Database],
            ].map(([name, Icon]) => {
              const TechnologyIcon = Icon as typeof Code2;

              return (
                <div
                  key={name as string}
                  className="flex items-center gap-2 text-sm font-semibold text-muted-foreground transition hover:text-foreground"
                >
                  <TechnologyIcon className="h-4 w-4" />
                  {name as string}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================
          FEATURES SECTION
      ========================================= */}

      <section
        id="features"
        className="mx-auto max-w-7xl px-5 py-28 sm:px-8 lg:py-32"
      >
        <motion.div {...reveal} className="mx-auto max-w-2xl text-center">

          <div className="inline-flex items-center gap-2 rounded-full border border-violet-500/20 bg-violet-500/[0.06] px-4 py-2 text-[10px] font-bold tracking-widest text-violet-600 dark:text-violet-300">
            <Sparkles className="h-3.5 w-3.5" />
            CORE CAPABILITIES
          </div>

          <h2 className="mt-6 text-4xl font-bold tracking-[-0.05em] sm:text-5xl">
            Security without{" "}
            <span className="bg-gradient-to-r from-violet-500 to-cyan-500 bg-clip-text text-transparent">
              complexity.
            </span>
          </h2>

          <p className="mt-5 leading-8 text-muted-foreground">
            Everything you need to understand and experience
            modern authentication and authorization in one
            unified platform.
          </p>
        </motion.div>

        <motion.div
          {...motionProps}
          className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {features.map((feature, index) => {
            const Icon = feature.icon;
            const isActive = activeFeature === index;

            return (
              <motion.div
                key={feature.number}
                variants={fadeUp}
                whileHover={
                  shouldReduceMotion
                    ? {}
                    : { y: -8, transition: { duration: 0.25 } }
                }
                onHoverStart={() => setActiveFeature(index)}
                onHoverEnd={() => setActiveFeature(null)}
              >
                <Card className="group relative h-full overflow-hidden rounded-2xl border-border/70 bg-card/70 p-7 transition-colors hover:border-violet-500/40 hover:bg-card">

                  <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-violet-500/[0.06] blur-3xl transition group-hover:bg-violet-500/15" />

                  <div className="relative">

                    <div className="flex items-center justify-between">
                      <div className="rounded-xl border border-violet-500/20 bg-violet-500/[0.08] p-3 text-violet-600 transition group-hover:scale-110 dark:text-violet-300">
                        <Icon className="h-5 w-5" />
                      </div>

                      <span className="text-xs font-bold tracking-widest text-muted-foreground/60">
                        {feature.number}
                      </span>
                    </div>

                    <h3 className="mt-7 text-lg font-bold tracking-tight">
                      {feature.title}
                    </h3>

                    <p className="mt-3 min-h-[84px] text-sm leading-7 text-muted-foreground">
                      {feature.description}
                    </p>

                    <div className="mt-6 flex items-center justify-between border-t border-border pt-5">
                      <span className="text-[9px] font-bold tracking-[0.15em] text-muted-foreground">
                        EXPLORE CAPABILITY
                      </span>

                      <motion.div
                        animate={{
                          x: isActive ? 4 : 0,
                          color: isActive ? "var(--tw-probe)" : "currentColor",
                        }}
                      >
                        <ArrowUpRight className="h-4 w-4 text-muted-foreground transition group-hover:text-violet-500" />
                      </motion.div>
                    </div>

                  </div>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      </section>

      {/* =========================================
          SECURITY FLOW SECTION
      ========================================= */}

      <section
        id="workflow"
        className="relative overflow-hidden border-y border-border/70 bg-muted/20"
      >
        <div className="absolute left-1/2 top-0 h-80 w-80 -translate-x-1/2 rounded-full bg-violet-500/[0.07] blur-[120px]" />

        <div className="relative mx-auto max-w-7xl px-5 py-28 sm:px-8 lg:py-32">

          <motion.div {...reveal} className="mx-auto max-w-2xl text-center">

            <div className="inline-flex items-center gap-2 text-[10px] font-bold tracking-[0.2em] text-violet-600 dark:text-violet-300">
              <Activity className="h-4 w-4" />
              HOW IT WORKS
            </div>

            <h2 className="mt-6 text-4xl font-bold tracking-[-0.05em] sm:text-5xl">
              From identity to{" "}
              <span className="bg-gradient-to-r from-violet-500 to-cyan-500 bg-clip-text text-transparent">
                authorized access.
              </span>
            </h2>

            <p className="mt-5 leading-8 text-muted-foreground">
              Understand the journey of a secure request
              through the authentication and authorization
              lifecycle.
            </p>

          </motion.div>

          <motion.div
            {...motionProps}
            className="relative mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
          >
            <div className="absolute left-[12%] right-[12%] top-10 hidden h-px bg-gradient-to-r from-violet-500/10 via-violet-500/50 to-cyan-500/10 lg:block" />

            {securityLayers.map((layer, index) => {
              const Icon = layer.icon;

              return (
                <motion.div
                  key={layer.number}
                  variants={fadeUp}
                  className="relative rounded-2xl border border-border bg-card/80 p-7 text-center backdrop-blur-xl transition hover:border-violet-500/40"
                >
                  <div className="relative z-10 mx-auto grid h-20 w-20 place-items-center rounded-2xl border border-violet-500/20 bg-background text-violet-500 shadow-lg shadow-violet-500/10">
                    <Icon className="h-8 w-8" />
                  </div>

                  <p className="mt-7 text-[10px] font-bold tracking-[0.2em] text-violet-500">
                    STEP {layer.number}
                  </p>

                  <h3 className="mt-3 text-lg font-bold">
                    {layer.title}
                  </h3>

                  <p className="mt-3 text-sm text-muted-foreground">
                    {layer.description}
                  </p>

                  {index !== securityLayers.length - 1 && (
                    <ArrowRight className="absolute -right-4 top-9 z-20 hidden h-7 w-7 rounded-full border border-border bg-background p-1.5 text-violet-500 lg:block" />
                  )}
                </motion.div>
              );
            })}
          </motion.div>

          {/* Flow information */}

          <motion.div
            {...reveal}
            className="mx-auto mt-12 max-w-3xl rounded-2xl border border-violet-500/20 bg-violet-500/[0.04] p-6 text-center sm:p-8"
          >
            <div className="flex items-center justify-center gap-2 text-sm font-bold">
              <Zap className="h-4 w-4 text-violet-500" />
              One continuous security lifecycle
            </div>

            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              Authenticate the identity, issue credentials,
              validate incoming requests and authorize access
              to protected resources.
            </p>
          </motion.div>

        </div>
      </section>

      {/* =========================================
          ARCHITECTURE SECTION
      ========================================= */}

      <section
        id="architecture"
        className="mx-auto max-w-7xl px-5 py-28 sm:px-8 lg:py-32"
      >
        <motion.div {...reveal} className="mx-auto max-w-2xl text-center">

          <div className="inline-flex items-center gap-2 text-[10px] font-bold tracking-[0.2em] text-violet-600 dark:text-violet-300">
            <Layers3 className="h-4 w-4" />
            SYSTEM ARCHITECTURE
          </div>

          <h2 className="mt-6 text-4xl font-bold tracking-[-0.05em] sm:text-5xl">
            Built with a{" "}
            <span className="bg-gradient-to-r from-violet-500 to-cyan-500 bg-clip-text text-transparent">
              modern stack.
            </span>
          </h2>

          <p className="mt-5 leading-8 text-muted-foreground">
            A clean separation between the frontend,
            security layer and persistent data storage.
          </p>

        </motion.div>

        <motion.div
          {...reveal}
          className="mt-16 rounded-[28px] border border-border bg-card/60 p-6 shadow-xl shadow-violet-500/[0.04] backdrop-blur-xl sm:p-10"
        >

          <div className="grid gap-5 lg:grid-cols-[1fr_auto_1fr_auto_1fr] lg:items-center">

            {/* Frontend */}

            <div className="rounded-2xl border border-border bg-background p-7 text-center transition hover:border-violet-500/40">
              <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-violet-500/10 text-violet-500">
                <Code2 className="h-7 w-7" />
              </div>

              <h3 className="mt-5 font-bold">
                Frontend
              </h3>

              <p className="mt-2 text-xs leading-6 text-muted-foreground">
                React · TypeScript
                <br />
                Tailwind · Axios
              </p>
            </div>

            <div className="flex justify-center text-violet-500">
              <ArrowRight className="hidden h-6 w-6 lg:block" />
              <ChevronRight className="h-6 w-6 rotate-90 lg:hidden" />
            </div>

            {/* Backend */}

            <div className="rounded-2xl border border-violet-500/30 bg-violet-500/[0.05] p-7 text-center shadow-lg shadow-violet-500/[0.05]">
              <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-violet-500/10 text-violet-500">
                <ShieldCheck className="h-7 w-7" />
              </div>

              <h3 className="mt-5 font-bold">
                Backend
              </h3>

              <p className="mt-2 text-xs leading-6 text-muted-foreground">
                Spring Boot
                <br />
                Spring Security · JWT
              </p>
            </div>

            <div className="flex justify-center text-violet-500">
              <ArrowRight className="hidden h-6 w-6 lg:block" />
              <ChevronRight className="h-6 w-6 rotate-90 lg:hidden" />
            </div>

            {/* Database */}

            <div className="rounded-2xl border border-border bg-background p-7 text-center transition hover:border-cyan-500/40">
              <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-cyan-500/10 text-cyan-500">
                <Database className="h-7 w-7" />
              </div>

              <h3 className="mt-5 font-bold">
                Database
              </h3>

              <p className="mt-2 text-xs leading-6 text-muted-foreground">
                Spring Data JPA
                <br />
                MySQL
              </p>
            </div>

          </div>

          {/* Technology badges */}

          <div className="mt-10 border-t border-border pt-8">

            <p className="text-center text-[10px] font-bold tracking-[0.2em] text-muted-foreground">
              TECHNOLOGY ECOSYSTEM
            </p>

            <div className="mt-6 flex flex-wrap justify-center gap-2">
              {technologies.map((technology) => (
                <span
                  key={technology}
                  className="rounded-lg border border-border bg-muted/40 px-4 py-2 text-xs font-semibold text-muted-foreground transition hover:border-violet-500/40 hover:text-foreground"
                >
                  {technology}
                </span>
              ))}
            </div>
          </div>

        </motion.div>
      </section>

      {/* =========================================
          SECURITY PHILOSOPHY / HIGHLIGHT
      ========================================= */}

      <section className="border-y border-border/70 bg-muted/20">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-24 sm:px-8 lg:grid-cols-2 lg:items-center lg:py-28">

          <motion.div {...reveal}>

            <div className="inline-flex items-center gap-2 text-[10px] font-bold tracking-[0.2em] text-violet-600 dark:text-violet-300">
              <Eye className="h-4 w-4" />
              SECURITY BY DESIGN
            </div>

            <h2 className="mt-6 text-4xl font-bold leading-tight tracking-[-0.05em] sm:text-5xl">
              Access should be{" "}
              <span className="bg-gradient-to-r from-violet-500 to-cyan-500 bg-clip-text text-transparent">
                earned, not assumed.
              </span>
            </h2>

            <p className="mt-6 max-w-xl leading-8 text-muted-foreground">
              Authentication establishes who a user is.
              Authorization determines what that user can
              access. Both work together to protect your
              application and its resources.
            </p>

            <div className="mt-9 space-y-5">

              {[
                "Verify identity before granting access.",
                "Validate credentials on protected requests.",
                "Enforce roles and permissions at the resource level.",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-3"
                >
                  <div className="mt-0.5 rounded-full bg-emerald-500/10 p-1 text-emerald-500">
                    <Check className="h-3.5 w-3.5" />
                  </div>

                  <p className="text-sm font-medium text-muted-foreground">
                    {item}
                  </p>
                </div>
              ))}

            </div>

          </motion.div>

          {/* Visual security panel */}

          <motion.div
            {...reveal}
            className="relative"
          >
            <div className="absolute inset-10 rounded-full bg-violet-500/10 blur-[80px]" />

            <div className="relative rounded-[28px] border border-border bg-card p-7 shadow-xl sm:p-9">

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold tracking-widest text-muted-foreground">
                    ACCESS CONTROL
                  </p>

                  <h3 className="mt-2 text-xl font-bold">
                    Permission matrix
                  </h3>
                </div>

                <div className="rounded-xl bg-violet-500/10 p-3 text-violet-500">
                  <LockKeyhole className="h-6 w-6" />
                </div>
              </div>

              <div className="mt-8 space-y-3">

                {[
                  {
                    role: "ADMIN",
                    permissions: "Full access",
                    color: "bg-violet-500",
                    width: "100%",
                  },
                  {
                    role: "USER",
                    permissions: "Standard access",
                    color: "bg-cyan-500",
                    width: "65%",
                  },
                  {
                    role: "GUEST",
                    permissions: "Limited access",
                    color: "bg-emerald-500",
                    width: "30%",
                  },
                ].map((item) => (
                  <div
                    key={item.role}
                    className="rounded-xl border border-border bg-muted/20 p-4"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold">
                        {item.role}
                      </span>

                      <span className="text-[10px] text-muted-foreground">
                        {item.permissions}
                      </span>
                    </div>

                    <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-muted">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: item.width }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className={`h-full rounded-full ${item.color}`}
                      />
                    </div>
                  </div>
                ))}

              </div>

              <div className="mt-6 flex items-center gap-3 rounded-xl border border-emerald-500/20 bg-emerald-500/[0.05] p-4">
                <ShieldCheck className="h-5 w-5 shrink-0 text-emerald-500" />

                <p className="text-xs leading-5 text-muted-foreground">
                  Access decisions are based on configured
                  roles and authorization rules.
                </p>
              </div>

            </div>
          </motion.div>

        </div>
      </section>

      {/* =========================================
          FINAL CTA
      ========================================= */}

      <section
        id="get-started"
        className="mx-auto max-w-7xl px-5 py-28 sm:px-8 lg:py-36"
      >
        <motion.div
          {...reveal}
          className="relative overflow-hidden rounded-[32px] border border-violet-500/25 bg-card px-7 py-16 text-center shadow-2xl shadow-violet-500/[0.06] sm:px-14 sm:py-24"
        >

          {/* CTA glow */}

          <div className="pointer-events-none absolute -left-32 -top-40 h-96 w-96 rounded-full bg-violet-500/15 blur-[110px]" />

          <div className="pointer-events-none absolute -bottom-40 -right-20 h-96 w-96 rounded-full bg-cyan-500/15 blur-[110px]" />

          <div className="relative z-10 mx-auto max-w-3xl">

            <motion.div
              animate={
                shouldReduceMotion
                  ? {}
                  : { y: [0, -7, 0] }
              }
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="mx-auto grid h-16 w-16 place-items-center rounded-2xl border border-violet-500/30 bg-violet-500/10 text-violet-500 shadow-lg shadow-violet-500/10"
            >
              <Shield className="h-8 w-8" />
            </motion.div>

            <div className="mt-8 inline-flex items-center gap-2 text-[10px] font-bold tracking-[0.2em] text-violet-600 dark:text-violet-300">
              <Sparkles className="h-4 w-4" />
              YOUR SECURITY JOURNEY STARTS HERE
            </div>

            <h2 className="mt-6 text-4xl font-bold leading-tight tracking-[-0.055em] sm:text-6xl">
              Ready to take control of{" "}
              <span className="bg-gradient-to-r from-violet-500 via-purple-500 to-cyan-500 bg-clip-text text-transparent">
                your identity?
              </span>
            </h2>

            <p className="mx-auto mt-6 max-w-xl leading-8 text-muted-foreground">
              Experience a modern authentication platform
              built around secure identity, controlled
              access and seamless user experiences.
            </p>

            <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">

              <Button
                size="lg"
                className="group h-12 rounded-xl bg-violet-600 px-8 text-white shadow-lg shadow-violet-500/20 hover:bg-violet-700"
                onClick={() => {
                  window.location.href = "/register";
                }}
              >
                Create your account

                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
              </Button>

              <Button
                size="lg"
                variant="outline"
                className="h-12 rounded-xl px-8"
                onClick={() => {
                  window.location.href = "/login";
                }}
              >
                Sign in

                <ArrowRight className="h-4 w-4" />
              </Button>

            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-5 text-[10px] font-medium text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5 text-emerald-500" />
                Secure authentication
              </span>

              <span className="flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5 text-emerald-500" />
                Controlled access
              </span>

              <span className="flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5 text-emerald-500" />
                Modern architecture
              </span>
            </div>

          </div>
        </motion.div>
      </section>

      {/* =========================================
          FOOTER
      ========================================= */}

      <footer className="border-t border-border/70 bg-muted/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-5 py-9 sm:px-8 md:flex-row">

          <a
            href="#home"
            className="flex items-center gap-3"
          >
            <div className="rounded-xl bg-gradient-to-br from-violet-600 to-cyan-500 p-2 text-white">
              <Shield className="h-5 w-5" />
            </div>

            <span className="text-lg font-bold tracking-tight">
              Auth<span className="text-violet-500">ly.</span>
            </span>
          </a>

          <p className="text-center text-xs text-muted-foreground">
            Identity protected. Access controlled. Built for trust.
          </p>

          <div className="flex items-center gap-5 text-xs text-muted-foreground">
            <a
              href="#features"
              className="transition hover:text-violet-500"
            >
              Features
            </a>

            <a
              href="#workflow"
              className="transition hover:text-violet-500"
            >
              Workflow
            </a>

            <a
              href="#architecture"
              className="transition hover:text-violet-500"
            >
              Architecture
            </a>
          </div>

        </div>
      </footer>

    </main>
  );
}

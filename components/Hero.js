"use client";
import { GridPattern } from "@/components/ui/grid-pattern";
import { Particles } from "@/components/ui/particles";
import { Clock, Rocket, Star } from "lucide-react";
import Image from "next/image";
import { useState, useEffect, useRef } from "react";

export default function Hero() {
  const cardRef = useRef(null);
  const [qty, setQty] = useState(() =>
    typeof window !== "undefined" && window.innerWidth < 768 ? 30 : 100,
  );
  const [isLight, setIsLight] = useState(false);

  const itemsInfo = [
    {
      label: "EXPERIENCE",
      value: "5+ Years",
    },
    {
      label: "STATUS",
      dot: true,
      value: "Available",
    },
    {
      label: "SPECIALITY",
      value: "Web Dev",
    },
    {
      label: "LOCATION",
      value: "United Kingdom",
    },
  ];

  const stats = [
    {
      icon: Clock,
      value: "5+",
      label: "Years Experience",
      sub: "Since 2021",
    },
    {
      icon: Rocket,
      value: "100+",
      label: "Projects Completed",
      sub: "WordPress, GHL & React",
    },
    {
      icon: Star,
      value: "Top Rated",
      label: "Seller",
      sub: "Fiverr & Upwork",
    },
  ];
  const handleMouseMove = (e) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(1000px) rotateX(${-y * 12}deg) rotateY(${x * 12}deg)`;
  };

  const handleMouseLeave = () => {
    if (cardRef.current) {
      cardRef.current.style.transform =
        "perspective(1000px) rotateX(0deg) rotateY(0deg)";
    }
  };

  useEffect(() => {
    const update = () => {
      const newQty = window.innerWidth < 768 ? 30 : 100;
      setQty(newQty);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  useEffect(() => {
    const checkTheme = () =>
      setIsLight(document.documentElement.classList.contains("light"));
    checkTheme();
    const obs = new MutationObserver(checkTheme);
    obs.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    return () => obs.disconnect();
  }, []);
  return (
    <section id="home" className="relative overflow-hidden ">
      {/* Background layer — */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <GridPattern
          width={40}
          height={40}
          className="text-[var(--border-strong)] opacity-60 [mask-image:radial-gradient(ellipse_at_center,white_30%,transparent_80%)]"
        />
        <Particles
          className="absolute inset-0"
          key={`${isLight ? "light" : "dark"}-${qty}`}
          quantity={qty}
          color={isLight ? "#0F172A" : "#ffffff"}
          vy={-0.5}
        />
      </div>
      <div className="grid grid-cols-1 m-8 md:mt-18 2xl:mt-32 items-center gap-12 text-center md:grid-cols-2 md:text-left">
        {/* ── Left column ── */}
        <div className="space-y-6 ">
          {/* Badge */}
          <div className="mx-auto flex w-fit items-center gap-2 md:mx-0 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-1.5">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500"></span>
            </span>
            <span className="whitespace-nowrap font-mono text-[10px] md:text-xs font-medium uppercase tracking-normal md:tracking-widest text-[var(--primary)]">
              Hello, I&apos;m Sohail, Available for projects
            </span>
          </div>

          {/* Heading */}
          <h1 className="font-display text-center text-2xl font-bold capitalize leading-snug md:text-left md:text-5xl md:font-normal md:leading-tight">
            I build websites and
            <br />
            GoHighLevel systems
            <br />
            <span>that win clients for you</span>
          </h1>
          {/* Paragragh */}
          <div className="mx-auto h-[3px] w-32 rounded-full bg-gradient-brand md:mx-0"></div>
          <p className="mx-auto max-w-[600px] text-base text-[var(--text-secondary)] md:mx-0 md:text-lg">
            I help local businesses capture leads and close deals faster with{" "}
            <a
              href="https://www.sohailworks.com/gohighlevel-expert"
              className="font-medium text-[var(--text-primary)] underline decoration-[var(--primary)] decoration-2 underline-offset-4 hover:text-[var(--primary)]"
            >
              GoHighLevel CRM and automation
            </a>
            ,{" "}
            <a
              href="https://www.sohailworks.com/wordpress-development-services"
              className="font-medium text-[var(--text-primary)] underline decoration-[var(--primary)] decoration-2 underline-offset-4 hover:text-[var(--primary)]"
            >
              WordPress websites
            </a>{" "}
            and{" "}
            <a
              href="https://www.sohailworks.com/web-app-development-services"
              className="font-medium text-[var(--text-primary)] underline decoration-[var(--primary)] decoration-2 underline-offset-4 hover:text-[var(--primary)]"
            >
              Next.js apps
            </a>{" "}
            for roofers, HVAC, plumbers, med spas and other local service
            businesses in the US and UK.
          </p>

          {/* Button Wrapper */}

          <div className="flex gap-4 justify-center md:justify-start">
            <a
              href="#portfolio"
              className="rounded-xl bg-[var(--secondary)] px-6 py-3 font-medium text-white transition-all hover:-translate-y-1 hover:bg-[var(--secondary-hover)] active:-translate-y-1 active:bg-[var(--secondary-hover)] active:scale-95"
            >
              View My Work
            </a>
            <a
              href="#contact"
              className="rounded-xl border border-[var(--border-default)] px-6 py-3 font-medium text-[var(--text-primary)] transition-all hover:-translate-y-1 hover:border-[var(--primary)] hover:text-[var(--primary)] active:text-[var(--primary)] active:border-[var(--primary)] active:scale-95"
            >
              Hire Me
            </a>
          </div>
        </div>

        {/* ── Right column ── */}
        <div className="relative flex items-center justify-center">
          {/* Card Glow on moving */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F97316] opacity-25 blur-3xl"
          />
          {/* ── Glass ID column ── */}
          <div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="w-full max-w-sm rounded-3xl border border-white/10 bg-white/[0.06] p-8 shadow-2xl backdrop-blur-md transition-transform duration-150"
          >
            {/* ── Profile Image Card Div ── */}
            <div className="mx-auto h-28 w-28 rounded-full bg-gradient-brand p-[3px]">
              <div className="h-full w-full overflow-hidden rounded-full">
                <Image
                  src="/images/profile.webp"
                  alt="Sohail"
                  width={256}
                  height={256}
                  priority
                  className="h-full w-full scale-[2.2] object-cover object-[50%_30%] origin-[46%_10%]"
                />
              </div>
            </div>
            {/* ── Name + Specialities ── */}
            <h3 className="font-display text-center mt-4 text-xl font-bold text-[var(--text-primary)]">
              Sohail
            </h3>

            <p className="mx-auto mt-2 w-fit whitespace-nowrap rounded-full border border-black/10 bg-black/5 px-2 md:px-3 py-1 text-center font-mono text-[10px] text-[var(--primary)] dark:border-white/10 dark:bg-white/5">
              WordPress, GHL & React Developer
            </p>

            {/* ── Info grid ── */}
            <div className="mt-6 grid grid-cols-2 gap-3 text-left">
              {itemsInfo.map((item, index) => (
                <div
                  key={index}
                  className="rounded-xl border border-black/10 bg-black/5 p-3 dark:border-white/10 dark:bg-white/5"
                >
                  <p className="font-mono text-[9px] tracking-widest text-gray-500 dark:text-gray-400 ">
                    {item.label}
                  </p>
                  <p className="mt-1 whitespace-nowrap text-xs sm:text-sm font-semibold text-[var(--text-primary)]">
                    {item.dot && (
                      <span className="relative mr-1.5 inline-flex h-2 w-2">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-75"></span>
                        <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500"></span>
                      </span>
                    )}

                    {item.value}
                  </p>
                </div>
              ))}
            </div>

            {/* ── Adding Divider ── */}
            <div className="my-4 h-px bg-black/10 dark:bg-white/10" />
            {/* ── Adding ID Text ── */}
            <p className="text-center font-mono text-[10px] tracking-[0.2em] text-gray-500 dark:text-gray-400">
              SW-2026-PRO
            </p>
          </div>
        </div>
      </div>
      {/* ── Stats strip ── */}
      <div className="mt-14 grid grid-cols-1 gap-6 px-6 sm:px-0 lg:grid-cols-3">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="group relative h-full overflow-hidden rounded-2xl border border-black/10 bg-black/[0.04] p-5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#6E73BE]/60 hover:shadow-[0_0_25px_rgba(110,115,190,0.25)] dark:border-white/10 dark:bg-white/[0.04] active:-translate-y-1 active:border-[#6E73BE]/60"
          >
            <div className="pointer-events-none absolute -right-8 -top-8 h-20 w-20 rounded-full bg-[#6E73BE]/10 blur-xl transition-all duration-300 group-hover:bg-[#6E73BE]/25"></div>
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#6E73BE]/30 bg-[#6E73BE]/10 text-[#6E73BE] transition-transform duration-300 group-hover:scale-110">
                <stat.icon />
              </div>
              <div className="flex flex-col gap-1 text-left">
                <p className="font-display text-3xl font-bold tracking-tight text-[var(--text-primary)]">
                  {stat.value}
                  {stat.suffix && (
                    <span className="text-[#6E73BE]">{stat.suffix}</span>
                  )}
                </p>
                <p className="text-base font-medium text-[var(--text-primary)]">
                  {stat.label}
                </p>
                <p className="text-sm text-black/60 dark:text-white/60">
                  {stat.sub}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

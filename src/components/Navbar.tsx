"use client";

import { ResumeLink } from "@/components/ui/ResumeLink";

import { useLanguage } from "@/i18n/Language";

import { Fragment, useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  Award,
  BriefcaseBusiness,
  ChevronDown,
  ChevronRight,
  FileText,
  FolderKanban,
  HeartHandshake,
  Mail,
  Menu,
  UserRound,
  Wrench,
  X,
  type LucideIcon,
} from "lucide-react";
import { siteConfig } from "@/data";

type NavItem = {
  label: string;
  href: string;
  icon: LucideIcon;
};

const mainLinks: NavItem[] = [
  { label: "About", href: "/about", icon: UserRound },
  { label: "Projects", href: "/projects", icon: FolderKanban },
  { label: "Experience", href: "/experience", icon: BriefcaseBusiness },
  { label: "Skills", href: "/skills", icon: Wrench },
];

const secondaryLinks: NavItem[] = [
  { label: "Community", href: "/engagements", icon: HeartHandshake },
  { label: "Certifications", href: "/certifications", icon: Award },
];

function sectionPath(id: string) {
  return id === "hero" ? "/" : `/${id}`;
}

// The underline belongs to EACH link, not to the <nav> element.
function desktopLinkClass(isActive: boolean) {
  return [
    "relative inline-flex h-10 items-center whitespace-nowrap px-3",
    "text-[13px] font-medium transition-colors duration-200",
    "after:absolute after:bottom-0 after:left-3 after:right-3",
    "after:h-[2px] after:rounded-full after:bg-[#6b162c]",
    "after:origin-center after:transition-transform after:duration-300",
    isActive
      ? "text-[#6b162c] after:scale-x-100"
      : "text-neutral-700 after:scale-x-0 hover:text-[#6b162c] hover:after:scale-x-100",
  ].join(" ");
}

function LanguageSwitch() {
  const { language, setLanguage, t } = useLanguage();
  return (
    <div role="group" aria-label={t("Language")}
      className="flex h-10 shrink-0 items-center rounded-full border border-[#6b162c]/30 p-1 text-[11px] font-semibold text-[#6b162c]">
      {(["fr", "en"] as const).map(code => (
        <Fragment key={code}>
          {code === "en" && <span aria-hidden="true" className="mx-0.5 opacity-40">|</span>}
          <button
            type="button"
            lang={code}
            aria-label={code === "fr" ? "Français" : "English"}
            aria-pressed={language === code}
            onClick={() => setLanguage(code)}
            className={`h-full w-8 rounded-full uppercase transition-colors duration-200 sm:w-9 ${
              language === code
                ? "bg-[#6b162c] text-white"
                : "bg-transparent hover:bg-[#6b162c]/10"
            }`}
          >
            {code}
          </button>
        </Fragment>
      ))}
    </div>
  );
}

export function Navbar() {
  const { language, t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState("hero");
  const moreRef = useRef<HTMLDivElement>(null);

  const navRef = useRef<HTMLElement>(null);
  const atAnchor = useRef(true);

  useLayoutEffect(() => {
    const nav = navRef.current;
    if (!nav) return;
    const sections = Array.from(document.querySelectorAll<HTMLElement>("main > section[id]"));
    const sectionForPath = (path: string) => sections.find(s => sectionPath(s.id) === path);
    const legacySection = (hash: string) => sections.find(s => s.id === hash.slice(1));
    const currentTarget = () => legacySection(location.hash) ?? sectionForPath(location.pathname);
    let frame = 0;
    let settleTimer = 0;
    let navigating = false;

    const activate = (id: string, clicked = false) => {
      setActiveId(id);
      const path = sectionPath(id);
      if (location.pathname === path && !location.hash) return;
      const url = path + location.search;
      if (clicked && location.pathname !== path) {
        history.pushState(history.state, "", url);
      } else {
        history.replaceState(history.state, "", url);
      }
    };

    const updateActiveSection = () => {
      frame = 0;
      setScrolled(window.scrollY > 24);
      if (navigating) return;

      // Activate the next section as its heading enters the area below the bar.
      const threshold = nav.getBoundingClientRect().bottom + nav.offsetHeight;
      let current = sections[0];
      for (const section of sections) {
        if (section.getBoundingClientRect().top > threshold) break;
        current = section;
      }
      if (!current) return;
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1) {
        current = sections[sections.length - 1];
      }
      const offset = parseFloat(getComputedStyle(current).scrollMarginTop);
      atAnchor.current = Math.abs(current.getBoundingClientRect().top - offset) < 2;
      activate(current.id);
    };

    const finishNavigation = () => {
      navigating = false;
      window.clearTimeout(settleTimer);
      if (!frame) frame = requestAnimationFrame(updateActiveSection);
    };

    const scheduleUpdate = () => {
      if (navigating) {
        // Also handles browsers without scrollend and clicks on the current anchor.
        window.clearTimeout(settleTimer);
        settleTimer = window.setTimeout(finishNavigation, 150);
      }
      if (!frame) frame = requestAnimationFrame(updateActiveSection);
    };

    const navigate = (section: HTMLElement, clicked = false) => {
      navigating = true;
      activate(section.id, clicked);
      section.scrollIntoView({ block: "start" });
      scheduleUpdate();
    };

    const handleClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey ||
          event.shiftKey || event.altKey || !(event.target instanceof Element)) return;
      const link = event.target.closest<HTMLAnchorElement>("a[href]");
      if (!link || link.target || link.hasAttribute("download") || link.origin !== location.origin) return;
      const section = link.hash ? legacySection(link.hash) : sectionForPath(link.pathname);
      if (!section) return;
      event.preventDefault();
      navigate(section, true);
    };

    const handleLocationChange = () => {
      if (location.hash === "#main-content") return;
      const section = currentTarget();
      if (section) navigate(section);
    };

    // Restore a direct link after hydration or a change in translated content height.
    const target = currentTarget();
    if (target && atAnchor.current) target.scrollIntoView({ behavior: "instant" });
    updateActiveSection();

    // Keep an aligned anchor in place when fonts load or the viewport changes.
    // Once the reader scrolls into a section, never snap back to its start.
    const alignAfterResize = () => {
      const section = sectionForPath(location.pathname);
      if (section && atAnchor.current && !navigating) {
        const top = section.getBoundingClientRect().top;
        const offset = parseFloat(getComputedStyle(section).scrollMarginTop);
        if (section.id !== "hero" && Math.abs(top - offset) > 1) {
          section.scrollIntoView({ behavior: "instant" });
        }
      }
      scheduleUpdate();
    };
    const observer = new ResizeObserver(alignAfterResize);
    for (const section of sections) observer.observe(section);
    observer.observe(nav);
    document.addEventListener("click", handleClick);
    window.addEventListener("hashchange", handleLocationChange);
    window.addEventListener("popstate", handleLocationChange);
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", alignAfterResize);
    document.addEventListener("scrollend", finishNavigation);
    document.documentElement.dataset.scrollReady = "true";

    return () => {
      observer.disconnect();
      document.removeEventListener("click", handleClick);
      window.removeEventListener("hashchange", handleLocationChange);
      window.removeEventListener("popstate", handleLocationChange);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", alignAfterResize);
      document.removeEventListener("scrollend", finishNavigation);
      delete document.documentElement.dataset.scrollReady;
      cancelAnimationFrame(frame);
      window.clearTimeout(settleTimer);
    };
  }, [language]);

  useEffect(() => {
    const handleOutsideClick = (event: PointerEvent) => {
      if (moreRef.current && !moreRef.current.contains(event.target as Node)) {
        setMoreOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMoreOpen(false);
        setMobileOpen(false);
      }
    };

    document.addEventListener("pointerdown", handleOutsideClick);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handleOutsideClick);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const closeMenus = () => {
    setMobileOpen(false);
    setMoreOpen(false);
  };

  const isMoreActive = secondaryLinks.some(
    (link) => link.href === sectionPath(activeId)
  );

  return (
  
<nav
  ref={navRef}
  aria-label={t("Main navigation")}
  className={`
    fixed left-0 right-0 top-0 z-[999]
    border-b
    transition-all duration-300 ease-in-out
    ${
      scrolled
        ? "border-[#6b162c]/10 bg-[#FAF8F5]/95 backdrop-blur-xl shadow-[0_4px_20px_rgba(45,12,22,0.05)]"
        : "border-transparent bg-transparent hover:border-[#6b162c]/10 hover:bg-[#FAF8F5]/95 hover:backdrop-blur-xl"
    }
  `}
>

      <div className="mx-auto max-w-7xl px-3 sm:px-6 md:px-10">
        <div className="flex h-[var(--navbar-height)] items-center justify-between gap-1 sm:gap-4">
          {/* BRAND */}
          <a
            href="/"
            aria-current={activeId === "hero" ? "location" : undefined}
            onClick={closeMenus}
            className="text-[13px] min-[360px]:text-[15px] font-extrabold tracking-tight text-neutral-950 transition-colors hover:text-[#6b162c] sm:text-[17px]"
          >
            {siteConfig.name}
          </a>

          {/* DESKTOP NAVIGATION */}
          <div className="hidden items-center gap-1 xl:flex">
            {mainLinks.map(({ label, href }) => {
              const isActive = activeId === href.slice(1);

              return (
                <a
                  key={href}
                  href={href}
                  onClick={closeMenus}
                  aria-current={isActive ? "location" : undefined}
                  className={desktopLinkClass(isActive)}
                >
                  {t(label)}
                </a>
              );
            })}

            {/* MORE DROPDOWN */}
            <div className="relative" ref={moreRef}>
              <button
                type="button"
                aria-haspopup="true"
                aria-current={isMoreActive && !moreOpen ? "location" : undefined}
                aria-expanded={moreOpen}
                aria-controls="navbar-more-menu"
                onClick={() => setMoreOpen((previous) => !previous)}
                className={`${desktopLinkClass(isMoreActive || moreOpen)} gap-1`}
              >
                {t("More")}
                <ChevronDown
                  size={15}
                  className={`transition-transform duration-200 ${
                    moreOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {moreOpen && (
                <div
                  id="navbar-more-menu"
                  className="absolute right-0 top-[calc(100%+12px)] w-56 rounded-2xl border border-neutral-200 bg-white p-2 shadow-[0_20px_55px_rgba(35,20,25,0.13)]"
                >
                  {secondaryLinks.map(({ label, href, icon: Icon }) => {
                    const isActive = activeId === href.slice(1);

                    return (
                      <a
                        key={href}
                        href={href}
                        onClick={closeMenus}
                        aria-current={isActive ? "location" : undefined}
                        className={`flex items-center gap-3 rounded-xl px-3 py-3 text-[13px] font-medium transition-colors hover:bg-[#FAF8F5] hover:text-[#6b162c] ${
                          isActive ? "text-[#6b162c]" : "text-neutral-700"
                        }`}
                      >
                        <Icon size={17} className="text-[#6b162c]" />
                        {t(label)}
                      </a>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

         
        
{/* DESKTOP ACTIONS */}
<div className="hidden shrink-0 items-center gap-3 xl:flex">

  {/* VIEW CV */}
  <ResumeLink
    action="view"
    icon={<FileText size={15} />}
    className="
      group inline-flex h-10 items-center justify-center
      gap-2 whitespace-nowrap
      rounded-full border border-[#6b162c]
      bg-white/40 px-5
      text-[12px] font-semibold text-[#6b162c]
      transition-all duration-300
      hover:bg-[#6b162c] hover:text-white
      hover:shadow-md
    "
  />

  {/* CONTACT */}
  <a
    href="/contact"
    aria-current={activeId === "contact" ? "location" : undefined}
    onClick={closeMenus}
    className="
      inline-flex h-10 items-center
      justify-center gap-2 whitespace-nowrap
      rounded-full bg-[#6b162c]
      px-5 text-[12px] font-semibold text-white
      shadow-[0_6px_18px_rgba(107,22,44,0.18)]
      transition-all duration-300
      hover:bg-[#4b0718]
      hover:shadow-lg
    "
  >
    <Mail size={15} />
    {t("Let's talk")}
  </a>

  <LanguageSwitch />
</div>

          <div className="ml-auto xl:hidden"><LanguageSwitch /></div>
          {/* MOBILE MENU BUTTON */}
          <button
            type="button"
            aria-label={mobileOpen ? t("Close navigation menu") : t("Open navigation menu")}
            aria-expanded={mobileOpen}
            aria-controls="navbar-mobile-menu"
            onClick={() => {
              setMobileOpen((previous) => !previous);
              setMoreOpen(false);
            }}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#6b162c]/15 text-[#6b162c] transition-colors hover:bg-[#6b162c]/[0.06] xl:hidden"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      {mobileOpen && (
        <div
          id="navbar-mobile-menu"
          className="absolute inset-x-0 top-full max-h-[calc(100dvh-var(--navbar-height))] overflow-y-auto border-t border-neutral-200 bg-[#FAF8F5] px-6 pb-6 pt-3 shadow-xl xl:hidden"
        >
          {[...mainLinks, ...secondaryLinks].map(({ label, href, icon: Icon }) => {
            const isActive = activeId === href.slice(1);

            return (
              <a
                key={href}
                href={href}
                onClick={closeMenus}
                aria-current={isActive ? "location" : undefined}
                className={`flex items-center justify-between border-b border-neutral-200/70 px-3 py-3.5 text-sm font-medium transition-colors hover:text-[#6b162c] ${
                  isActive ? "text-[#6b162c]" : "text-neutral-700"
                }`}
              >
                <span className="flex items-center gap-3">
                  <Icon size={18} className={isActive ? "text-[#6b162c]" : "text-neutral-500"} />
                  {t(label)}
                </span>
                <ChevronRight size={16} className="text-neutral-400" />
              </a>
            );
          })}

          <div className="mt-4 grid grid-cols-2 gap-3 pt-2">
            <ResumeLink
              action="view"
              icon={<FileText size={16} />}
              onClick={closeMenus}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#6b162c]/35 px-3 py-3 text-sm font-semibold text-[#6b162c]"
            />
            <a
              href="/contact"
              aria-current={activeId === "contact" ? "location" : undefined}
              onClick={closeMenus}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#6b162c] px-3 py-3 text-sm font-semibold text-white"
            >
              <Mail size={16} /> {t("Let's talk")}
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import NavItem from "./NavItem";
import {
  aiGroups,
  aiHubHref,
  contactHref,
  marketplaceLinks,
  serviceGroups,
  servicesHubHref,
  type NavGroup,
  type NavLink,
} from "./site-nav";

type MenuId = "services" | "ai";

const DESKTOP_QUERY = "(min-width: 1200px)";
const HOVER_QUERY = "(hover: hover) and (pointer: fine)";

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={`h-3.5 w-3.5 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

function GroupIcon({ id, dark = false }: { id: string; dark?: boolean }) {
  const boxClass = dark
    ? "inline-grid h-[29px] w-[29px] shrink-0 place-items-center rounded-lg bg-[#1d4354] text-[16px] text-[#75d6e0]"
    : "inline-grid h-[25px] w-[25px] shrink-0 place-items-center rounded-[7px] bg-[#e2f5f7] text-[15px] text-[#0b93a8]";

  const svgSize = dark ? "h-[19px] w-[19px]" : "h-[17px] w-[17px]";

  if (id === "generative-ai") {
    return (
      <span className={boxClass} aria-hidden="true">
        <svg className={svgSize} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d="m12 3 2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5Z" />
        </svg>
      </span>
    );
  }
  if (id === "agentic-ai") {
    return (
      <span className={boxClass} aria-hidden="true">
        <svg className={svgSize} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <rect x="4" y="7" width="16" height="13" rx="3" />
          <path d="M12 3v4M8 12h.01M16 12h.01M8 16h8" />
        </svg>
      </span>
    );
  }
  if (id === "ai-engineering") {
    return (
      <span className={boxClass} aria-hidden="true">
        <svg className={svgSize} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <rect x="6" y="6" width="12" height="12" rx="2" />
          <path d="M9 2v4m6-4v4M9 18v4m6-4v4M2 9h4m-4 6h4m12-6h4m-4 6h4" />
        </svg>
      </span>
    );
  }

  const glyphMap: Record<string, string> = {
    "web-experience": "⌘",
    commerce: "▣",
    "intelligence-growth": "✦",
    "cloud-delivery": "☁",
    marketplace: "▣",
  };
  return (
    <span className={boxClass} aria-hidden="true">
      {glyphMap[id] ?? "◆"}
    </span>
  );
}

export default function Header() {
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState<MenuId | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [mobileAiOpen, setMobileAiOpen] = useState(false);
  const [mobileServiceGroup, setMobileServiceGroup] = useState<string | null>(null);
  const [mobileAiGroup, setMobileAiGroup] = useState<string | null>(null);

  const headerRef = useRef<HTMLElement>(null);
  const servicesToggleRef = useRef<HTMLButtonElement>(null);
  const aiToggleRef = useRef<HTMLButtonElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const mobilePanelRef = useRef<HTMLDivElement>(null);
  const mobileCloseRef = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const servicesMenuId = useId();
  const aiMenuId = useId();
  const mobileNavId = useId();

  const cancelClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  };

  const scheduleClose = () => {
    cancelClose();
    closeTimer.current = setTimeout(() => setOpenMenu(null), 170);
  };

  const closeDesktop = () => {
    cancelClose();
    setOpenMenu(null);
  };

  const closeMobile = (returnFocus = false) => {
    setMobileOpen(false);
    setMobileServicesOpen(false);
    setMobileAiOpen(false);
    setMobileServiceGroup(null);
    setMobileAiGroup(null);
    if (returnFocus) menuButtonRef.current?.focus();
  };

  const hoverOpen = (menu: MenuId) => {
    if (!window.matchMedia(DESKTOP_QUERY).matches) return;
    if (!window.matchMedia(HOVER_QUERY).matches) return;
    cancelClose();
    setOpenMenu(menu);
  };

  const toggleMenu = (menu: MenuId) => {
    cancelClose();
    setOpenMenu((current) => (current === menu ? null : menu));
  };

  const focusMenuLink = (menu: MenuId) => {
    const id = menu === "services" ? servicesMenuId : aiMenuId;
    requestAnimationFrame(() => {
      document.getElementById(id)?.querySelector<HTMLElement>("a")?.focus();
    });
  };

  const onServicesKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key !== "ArrowDown") return;
    event.preventDefault();
    cancelClose();
    setOpenMenu("services");
    focusMenuLink("services");
  };

  const onAiKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key !== "ArrowDown") return;
    event.preventDefault();
    cancelClose();
    setOpenMenu("ai");
    focusMenuLink("ai");
  };

  useEffect(() => {
    return () => cancelClose();
  }, []);

  useEffect(() => {
    const desktop = window.matchMedia(DESKTOP_QUERY);
    const onChange = () => {
      if (desktop.matches) {
        setMobileOpen(false);
        setMobileServicesOpen(false);
        setMobileAiOpen(false);
        setMobileServiceGroup(null);
        setMobileAiGroup(null);
      } else {
        if (closeTimer.current) clearTimeout(closeTimer.current);
        setOpenMenu(null);
      }
    };
    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (mobileOpen) mobileCloseRef.current?.focus();
  }, [mobileOpen]);

  useEffect(() => {
    function onKeyDown(event: globalThis.KeyboardEvent) {
      if (event.key !== "Escape") return;
      if (openMenu) {
        event.preventDefault();
        const toggle = openMenu === "services" ? servicesToggleRef : aiToggleRef;
        if (closeTimer.current) clearTimeout(closeTimer.current);
        setOpenMenu(null);
        toggle.current?.focus();
        return;
      }
      if (mobileOpen) {
        event.preventDefault();
        closeMobile(true);
      }
    }

    function onPointerDown(event: MouseEvent) {
      if (!headerRef.current?.contains(event.target as Node)) {
        if (closeTimer.current) clearTimeout(closeTimer.current);
        setOpenMenu(null);
      }
    }

    function onFocusIn(event: FocusEvent) {
      if (!openMenu) return;
      if (!headerRef.current?.contains(event.target as Node)) {
        if (closeTimer.current) clearTimeout(closeTimer.current);
        setOpenMenu(null);
      }
    }

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("focusin", onFocusIn);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("focusin", onFocusIn);
    };
  }, [mobileOpen, openMenu]);

  const onMobileKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "Tab" || !mobilePanelRef.current) return;
    const items = Array.from(
      mobilePanelRef.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"),
    ).filter((item) => !item.hidden && item.tabIndex !== -1);
    if (items.length === 0) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 border-b border-white/10 text-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[#05080c]/88 backdrop-blur-md"
      />
      <div className="inf-container flex min-h-[78px] items-center justify-between gap-4">
        <Link
          href="/"
          onClick={() => closeMobile(false)}
          aria-label="Infinium Solution home"
          className="rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300"
        >
          <Image
            src="/infinium-logo-white.png"
            alt="Infinium Solution"
            width={190}
            height={65}
            preload
            className="h-auto w-[145px] object-contain min-[1200px]:w-[165px]"
          />
        </Link>

        <nav className="hidden items-center gap-3.5 min-[1200px]:flex min-[1320px]:gap-5" aria-label="Main navigation">
          <Link className="nav-link" href="/#why">
            Why Us
          </Link>
          <Link
            className="nav-link"
            href="/about"
            aria-current={pathname === "/about" ? "page" : undefined}
          >
            About Us
          </Link>
          <Link
            className="nav-link"
            href="/projects"
            aria-current={pathname === "/projects" || pathname === "/solutions" ? "page" : undefined}
          >
            Our Projects
          </Link>
          <Link
            className="nav-link"
            href="/clients"
            aria-current={pathname === "/clients" ? "page" : undefined}
          >
            Clients
          </Link>

          <div
            className="flex items-center gap-0.5"
            onMouseEnter={() => hoverOpen("services")}
            onMouseLeave={scheduleClose}
          >
            <Link
              className="nav-link"
              href={servicesHubHref}
              onClick={closeDesktop}
              aria-current={pathname === "/services" ? "page" : undefined}
              data-open={openMenu === "services" ? "true" : undefined}
            >
              Services
            </Link>
            <button
              ref={servicesToggleRef}
              type="button"
              className="nav-toggle"
              aria-label="Toggle services submenu"
              aria-expanded={openMenu === "services"}
              aria-controls={servicesMenuId}
              onClick={() => toggleMenu("services")}
              onKeyDown={onServicesKeyDown}
            >
              <Chevron open={openMenu === "services"} />
            </button>
            <DesktopPanel
              id={servicesMenuId}
              open={openMenu === "services"}
              label="Services"
              onMouseEnter={cancelClose}
              onMouseLeave={scheduleClose}
            >
              <div className="grid gap-6 min-[1200px]:grid-cols-[repeat(4,minmax(0,1fr))_245px]">
                {serviceGroups.map((group) => (
                  <LinkGroup key={group.id} group={group} onNavigate={closeDesktop} />
                ))}
                <MenuCta
                  title="Have a project in mind?"
                  text="Talk with our team about your next digital solution."
                  onNavigate={closeDesktop}
                />
              </div>
              <div className="mt-5 border-t border-[#dbe5eb] pt-4">
                <h3 className="menu-heading border-b-0 pb-0">
                  <GroupIcon id="marketplace" />
                  <span>Marketplace &amp; Store Management</span>
                </h3>
                <ul className="mt-2 grid gap-x-6 gap-y-0.5 sm:grid-cols-2 xl:grid-cols-4">
                  {marketplaceLinks.map((item) => (
                    <li key={item.href}>
                      <MenuLink item={item} onNavigate={closeDesktop} />
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#dbe5eb] pt-3.5 text-xs">
                <p className="text-[#657d8d]">
                  Explore Infinium’s development, design, commerce and technology expertise.
                </p>
                <Link
                  href={servicesHubHref}
                  onClick={closeDesktop}
                  className="font-extrabold text-[#0b8297] hover:underline"
                >
                  View All Services →
                </Link>
              </div>
            </DesktopPanel>
          </div>

          <div
            className="flex items-center gap-0.5"
            onMouseEnter={() => hoverOpen("ai")}
            onMouseLeave={scheduleClose}
          >
            <Link
              className="nav-link"
              href={aiHubHref}
              onClick={closeDesktop}
              aria-current={pathname === "/ai-development" ? "page" : undefined}
              data-open={openMenu === "ai" ? "true" : undefined}
            >
              AI Development
            </Link>
            <button
              ref={aiToggleRef}
              type="button"
              className="nav-toggle"
              aria-label="Toggle AI Development submenu"
              aria-expanded={openMenu === "ai"}
              aria-controls={aiMenuId}
              onClick={() => toggleMenu("ai")}
              onKeyDown={onAiKeyDown}
            >
              <Chevron open={openMenu === "ai"} />
            </button>
            <DesktopPanel
              id={aiMenuId}
              open={openMenu === "ai"}
              label="AI Development"
              onMouseEnter={cancelClose}
              onMouseLeave={scheduleClose}
            >
              <div className="grid gap-6 min-[1200px]:grid-cols-[minmax(0,1.5fr)_minmax(0,0.85fr)_minmax(0,1fr)_245px]">
                {aiGroups.map((group) => (
                  <LinkGroup
                    key={group.id}
                    group={group}
                    onNavigate={closeDesktop}
                    twoColumn={group.id === "generative-ai"}
                  />
                ))}
                <MenuCta
                  title="Discuss your AI project."
                  text="Plan a useful AI feature around your business needs."
                  onNavigate={closeDesktop}
                />
              </div>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#dbe5eb] pt-3.5 text-xs">
                <p className="text-[#657d8d]">Explore generative AI, agents and AI engineering services.</p>
                <Link
                  href={aiHubHref}
                  onClick={closeDesktop}
                  className="font-extrabold text-[#0b8297] hover:underline"
                >
                  View All AI Services →
                </Link>
              </div>
            </DesktopPanel>
          </div>

          <Link
            className="nav-link"
            href="/case-studies"
            aria-current={pathname.startsWith("/case-studies") ? "page" : undefined}
          >
            Case Studies
          </Link>
          <Link
            className="nav-link"
            href="/career"
            aria-current={pathname === "/career" ? "page" : undefined}
          >
            Career
          </Link>
          <Link
            className="nav-link"
            href={contactHref}
            aria-current={pathname === "/contact" ? "page" : undefined}
          >
            Contact
          </Link>
        </nav>

        <Link href={contactHref} className="nav-cta hidden min-[1200px]:inline-flex">
          Start a Project ↗
        </Link>

        <button
          ref={menuButtonRef}
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-xl leading-none text-white transition hover:border-cyan-300 min-[1200px]:hidden"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          aria-controls={mobileNavId}
          onClick={() => {
            if (mobileOpen) closeMobile(false);
            else {
              closeDesktop();
              setMobileOpen(true);
            }
          }}
        >
          {mobileOpen ? "×" : "☰"}
        </button>
      </div>

      {/* Mega-menu dim backdrop */}
      <div
        aria-hidden="true"
        onClick={closeDesktop}
        className={`fixed inset-x-0 top-[78px] bottom-0 z-30 hidden bg-[#00070e]/25 transition-opacity duration-200 min-[1200px]:block ${
          openMenu ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      {mobileOpen && (
        <button
          type="button"
          className="fixed inset-0 z-40 h-[100dvh] bg-black/60 min-[1200px]:hidden"
          aria-label="Close navigation"
          onClick={() => closeMobile(true)}
        />
      )}

      <div
        id={mobileNavId}
        ref={mobilePanelRef}
        className={`fixed top-0 right-0 bottom-0 z-50 h-[100dvh] w-[min(390px,90vw)] overflow-y-auto bg-[#08131d] text-white shadow-[-15px_0_45px_rgba(0,0,0,0.35)] transition-all duration-300 min-[1200px]:hidden ${
          mobileOpen ? "visible translate-x-0" : "pointer-events-none invisible translate-x-full"
        }`}
        aria-hidden={!mobileOpen}
        inert={!mobileOpen}
        onKeyDown={onMobileKeyDown}
      >
        <div className="flex items-center justify-between border-b border-[#274052] px-5 py-4">
          <Image
            src="/infinium-logo-white.png"
            alt=""
            width={145}
            height={50}
            className="h-auto w-[145px] object-contain"
          />
          <button
            ref={mobileCloseRef}
            type="button"
            className="inline-flex h-[38px] w-[38px] items-center justify-center rounded-full border border-[#385264] bg-[#142a3b] text-2xl leading-none text-white"
            aria-label="Close navigation"
            onClick={() => closeMobile(true)}
          >
            ×
          </button>
        </div>

        <nav className="flex flex-col px-5 py-4 pb-8" aria-label="Mobile navigation">
          <Link className="mobile-link" href="/#why" onClick={() => closeMobile(false)}>
            Why Us
          </Link>
          <Link className="mobile-link" href="/about" onClick={() => closeMobile(false)}>
            About Us
          </Link>
          <Link
            className="mobile-link"
            href="/projects"
            aria-current={pathname === "/projects" || pathname === "/solutions" ? "page" : undefined}
            onClick={() => closeMobile(false)}
          >
            Our Projects
          </Link>
          <Link
            className="mobile-link"
            href="/clients"
            aria-current={pathname === "/clients" ? "page" : undefined}
            onClick={() => closeMobile(false)}
          >
            Clients
          </Link>

          <MobileSection
            title="Services"
            open={mobileServicesOpen}
            onToggle={() => setMobileServicesOpen((open) => !open)}
            panelId="mobile-services"
          >
            <Link className="mobile-all" href={servicesHubHref} onClick={() => closeMobile(false)}>
              <span>View All Services</span>
              <span aria-hidden="true">↗</span>
            </Link>
            {serviceGroups.map((group) => (
              <MobileGroup
                key={group.id}
                group={group}
                open={mobileServiceGroup === group.id}
                onToggle={() =>
                  setMobileServiceGroup((current) => (current === group.id ? null : group.id))
                }
                onNavigate={() => closeMobile(false)}
              />
            ))}
            <MobileGroup
              group={{ id: "marketplace", title: "Marketplace & Store Management", links: marketplaceLinks }}
              open={mobileServiceGroup === "marketplace"}
              onToggle={() =>
                setMobileServiceGroup((current) => (current === "marketplace" ? null : "marketplace"))
              }
              onNavigate={() => closeMobile(false)}
            />
          </MobileSection>

          <MobileSection
            title="AI Development"
            open={mobileAiOpen}
            onToggle={() => setMobileAiOpen((open) => !open)}
            panelId="mobile-ai"
          >
            <Link className="mobile-all" href={aiHubHref} onClick={() => closeMobile(false)}>
              <span>Explore AI Development</span>
              <span aria-hidden="true">↗</span>
            </Link>
            {aiGroups.map((group) => (
              <MobileGroup
                key={group.id}
                group={group}
                open={mobileAiGroup === group.id}
                onToggle={() => setMobileAiGroup((current) => (current === group.id ? null : group.id))}
                onNavigate={() => closeMobile(false)}
              />
            ))}
          </MobileSection>

          <Link className="mobile-link" href="/case-studies" onClick={() => closeMobile(false)}>
            Case Studies
          </Link>
          <Link
            className="mobile-link"
            href="/career"
            aria-current={pathname === "/career" ? "page" : undefined}
            onClick={() => closeMobile(false)}
          >
            Career
          </Link>
          <Link className="mobile-link" href={contactHref} onClick={() => closeMobile(false)}>
            Contact
          </Link>
          <Link href={contactHref} className="nav-cta mt-5 inline-flex justify-center" onClick={() => closeMobile(false)}>
            Start a Project ↗
          </Link>
        </nav>
      </div>
    </header>
  );
}

function DesktopPanel({
  id,
  open,
  label,
  children,
  onMouseEnter,
  onMouseLeave,
}: {
  id: string;
  open: boolean;
  label: string;
  children: ReactNode;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
}) {
  return (
    <div
      id={id}
      aria-label={label}
      aria-hidden={!open}
      inert={!open}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className={`absolute top-full right-0 left-0 z-40 max-h-[calc(100dvh-90px)] overflow-y-auto border-t border-[#e1e9ee] bg-[#f9fbfd] text-[#172e40] shadow-[0_18px_34px_rgba(0,14,30,0.17)] transition-all duration-200 ${
        open
          ? "pointer-events-auto visible translate-y-0 opacity-100"
          : "pointer-events-none invisible -translate-y-1.5 opacity-0"
      }`}
    >
      <div className="inf-container py-6">{children}</div>
    </div>
  );
}

function LinkGroup({
  group,
  onNavigate,
  twoColumn = false,
}: {
  group: NavGroup;
  onNavigate: () => void;
  twoColumn?: boolean;
}) {
  return (
    <section aria-labelledby={`${group.id}-heading`}>
      <h3 id={`${group.id}-heading`} className="menu-heading">
        <GroupIcon id={group.id} />
        <span>{group.title}</span>
      </h3>
      <ul className={twoColumn ? "mt-2 grid gap-x-5 sm:grid-cols-2" : "mt-2"}>
        {group.links.map((item) => (
          <li key={item.href}>
            <MenuLink item={item} onNavigate={onNavigate} />
          </li>
        ))}
      </ul>
    </section>
  );
}

function MenuLink({ item, onNavigate }: { item: NavLink; onNavigate: () => void }) {
  return (
    <NavItem
      item={item}
      onNavigate={onNavigate}
      className="block rounded-md py-2 text-[13.5px] leading-snug font-semibold text-[#1d3345] transition-all duration-150 hover:translate-x-[3px] hover:text-[#0b93a8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b93a8]"
      disabledClassName="flex items-center justify-between gap-2 py-2 text-[13.5px] font-semibold text-[#5a6f80]"
      badgeClassName="rounded-full border border-[#c4d3dd] px-2 py-0.5 text-[10px] font-bold tracking-wide text-[#56697a] uppercase"
    />
  );
}

function MenuCta({ title, text, onNavigate }: { title: string; text: string; onNavigate: () => void }) {
  return (
    <aside className="flex flex-col items-start justify-center gap-3 self-start rounded-[10px] bg-gradient-to-br from-[#104d78] to-[#087d99] p-5 text-white">
      <p className="text-[10px] font-extrabold tracking-[0.16em] text-[#a2e6ee]">LET’S COLLABORATE</p>
      <strong className="text-[19px] leading-snug">{title}</strong>
      <p className="text-xs leading-relaxed text-[#d2eaf1]">{text}</p>
      <Link
        href={contactHref}
        onClick={onNavigate}
        className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2.5 text-xs font-extrabold text-[#104d78] transition hover:bg-[#d9f4f6] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        Start a Conversation ↗
      </Link>
    </aside>
  );
}

function MobileSection({
  title,
  open,
  onToggle,
  panelId,
  children,
}: {
  title: string;
  open: boolean;
  onToggle: () => void;
  panelId: string;
  children: ReactNode;
}) {
  return (
    <div className={open ? "my-1.5 rounded-xl bg-[#112637] px-3" : ""}>
      <button
        type="button"
        className="mobile-link flex w-full items-center justify-between text-left"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={onToggle}
      >
        {title}
        <span aria-hidden="true" className="text-lg text-[#28aabc]">
          {open ? "−" : "+"}
        </span>
      </button>
      {open && (
        <div id={panelId} className="pb-3">
          {children}
        </div>
      )}
    </div>
  );
}

function MobileGroup({
  group,
  open,
  onToggle,
  onNavigate,
}: {
  group: NavGroup;
  open: boolean;
  onToggle: () => void;
  onNavigate: () => void;
}) {
  const panelId = `mobile-group-${group.id}`;
  return (
    <div className="border-b border-white/10">
      <button
        type="button"
        className="flex min-h-[52px] w-full items-center gap-2.5 py-3 text-left text-[13px] font-semibold"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={onToggle}
      >
        <GroupIcon id={group.id} dark />
        <span className="flex-1">{group.title}</span>
        <Chevron open={open} />
      </button>
      {open && (
        <ul id={panelId} className="mb-2 ml-9 rounded-[9px] bg-[#19384b] px-3 py-1">
          {group.links.map((item) => (
            <li key={item.href} className="border-b border-white/10 last:border-b-0">
              <NavItem
                item={item}
                onNavigate={onNavigate}
                className="block py-3 text-[12.5px] leading-snug text-[#e3edf4] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
                disabledClassName="flex items-center justify-between gap-2 py-3 text-[12.5px] leading-snug text-[#9fb4c3]"
                badgeClassName="rounded-full border border-white/25 px-2 py-0.5 text-[10px] font-bold tracking-wide text-[#b7c8d4] uppercase"
              />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

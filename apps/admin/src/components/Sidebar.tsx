"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ChartLineUp,
  Moon,
  Notebook,
  PencilSimpleLine,
  SidebarSimple,
  SignOut,
  Sun,
  type Icon,
} from "@phosphor-icons/react";
import { GlidePill, useGlide } from "@zyncat/ui/glide";
import { useTheme } from "@zyncat/ui/theme";
import { Tooltip } from "@zyncat/ui/tooltip";
import { logOutAction } from "@/actions/authActions";
import { matchDeepestSection, routes } from "@/config/routes";
import { useWebsites } from "@/hooks/useWebsites";

const NAV_ITEMS: readonly { icon: Icon; label: string; section: string }[] = [
  { icon: ChartLineUp, label: "Analytics", section: routes.analytics },
  { icon: Notebook, label: "Posts", section: routes.posts },
  { icon: PencilSimpleLine, label: "Drafts", section: routes.postDrafts },
];

export default function StudioSidebar({
  defaultExpanded,
}: {
  defaultExpanded: boolean;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [expanded, setExpanded] = useState(defaultExpanded);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const { resolvedPolarity, setPolarity } = useTheme();
  const railRef = useRef<HTMLElement>(null);
  const glide = useGlide(railRef);
  const activeSection = matchDeepestSection(pathname, NAV_ITEMS)?.section;

  useEffect(() => {
    document.cookie = `sidebar-expanded=${expanded}; path=/; max-age=31536000; SameSite=Lax`;
  }, [expanded]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "\\") {
        e.preventDefault();
        setExpanded((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const handleLogout = async () => {
    setIsLoggingOut(true);
    await logOutAction();
    router.replace("/");
    router.refresh();
  };

  const isDark = resolvedPolarity === "dark";
  const hover = {
    onPointerEnter: (e: React.PointerEvent<HTMLElement>) =>
      glide.enter(e.currentTarget),
  };

  return (
    <aside
      ref={railRef}
      onPointerLeave={glide.leave}
      data-expanded={expanded}
      className="rail"
      aria-label="Primary navigation"
    >
      <GlidePill glide={glide} className="hover-pill" />

      <Link href={routes.analytics} className="rail-brand">
        <span className="head text-heading">t</span>
        <span className="rail-label -ml-3 head text-heading">absircg</span>
      </Link>

      <nav className="rail-nav">
        {NAV_ITEMS.map(({ icon: ItemIcon, label, section }) => {
          const isActive = section === activeSection;
          return (
            <div key={section} className="contents">
              <Tooltip content={label} placement="right" disabled={expanded}>
                <Link
                  href={section}
                  aria-label={label}
                  aria-current={isActive ? "page" : undefined}
                  className="rail-item"
                  {...hover}
                >
                  <ItemIcon size={20} weight={isActive ? "fill" : "regular"} />
                  <span className="rail-label">{label}</span>
                </Link>
              </Tooltip>
              {section === routes.analytics && expanded && (
                <SiteLinks pathname={pathname} hover={hover} />
              )}
            </div>
          );
        })}
      </nav>

      <div className="rail-foot">
        <button
          type="button"
          className="rail-item"
          aria-label={isDark ? "Use the light look" : "Use the dark look"}
          onClick={() => setPolarity(isDark ? "light" : "dark")}
          {...hover}
        >
          {isDark ? <Sun size={20} /> : <Moon size={20} />}
          <span className="rail-label">{isDark ? "Light" : "Dark"}</span>
        </button>
        <button
          type="button"
          className="rail-item"
          aria-label="Sign out"
          disabled={isLoggingOut}
          onClick={handleLogout}
          {...hover}
        >
          <SignOut size={20} />
          <span className="rail-label">Sign out</span>
        </button>
        <Tooltip
          content={expanded ? "Fold the menu" : "Open the menu"}
          shortcut="⌘\"
          placement="right"
        >
          <button
            type="button"
            className="rail-item rail-fold"
            aria-label={expanded ? "Fold the menu" : "Open the menu"}
            aria-expanded={expanded}
            onClick={() => setExpanded(!expanded)}
            {...hover}
          >
            <SidebarSimple size={20} />
            <span className="rail-label">Fold</span>
          </button>
        </Tooltip>
      </div>
    </aside>
  );
}

function SiteLinks({
  pathname,
  hover,
}: {
  pathname: string;
  hover: Pick<React.HTMLAttributes<HTMLElement>, "onPointerEnter">;
}) {
  const { data: websites = [] } = useWebsites();

  return websites.map((site) => {
    const href = routes.analyticsWebsite(site.id);
    return (
      <Link
        key={site.id}
        href={href}
        aria-current={pathname === href ? "page" : undefined}
        className="rail-item rail-site rise"
        {...hover}
      >
        <span className="truncate">{site.name}</span>
      </Link>
    );
  });
}

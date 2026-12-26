"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { NavItem } from "@/data/navigation";

export function isActivePath(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

export function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 12 12"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
      className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}
    >
      <path d="M2 4l4 4 4-4" />
    </svg>
  );
}

/**
 * Desktop menu. Dropdown links are always in the HTML, so search engines see
 * them. Menus open on mouse hover, or with the arrow button (keyboard, touch).
 */
export function DesktopNav({ items, pathname }: { items: NavItem[]; pathname: string }) {
  const [open, setOpen] = useState<string | null>(null);

  useEffect(() => setOpen(null), [pathname]);

  return (
    <ul
      className="flex items-center gap-4 xl:gap-6"
      onKeyDown={(event) => {
        if (event.key === "Escape") setOpen(null);
      }}
    >
      {items.map((item) => {
        const isActive = isActivePath(pathname, item.href);
        const isOpen = open === item.href;
        const menuId = `menu-${item.href.slice(1)}`;

        return (
          <li
            key={item.href}
            className="relative flex items-center"
            onPointerEnter={(event) => {
              if (event.pointerType === "mouse") setOpen(item.children ? item.href : null);
            }}
            onPointerLeave={(event) => {
              if (event.pointerType === "mouse") setOpen(null);
            }}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) setOpen(null);
            }}
          >
            <Link
              href={item.href}
              aria-current={pathname === item.href ? "page" : undefined}
              onClick={() => setOpen(null)}
              className={`relative whitespace-nowrap py-2 font-body text-sm font-semibold transition-colors hover:text-primary ${
                isActive
                  ? "text-primary after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:bg-primary"
                  : "text-foreground"
              }`}
            >
              {item.label}
            </Link>
            {item.children ? (
              <>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={menuId}
                  aria-label={`${item.label} menu`}
                  onClick={() => setOpen(isOpen ? null : item.href)}
                  className="flex h-9 w-6 items-center justify-center text-foreground hover:text-primary"
                >
                  <Chevron open={isOpen} />
                </button>
                <div id={menuId} className={`${isOpen ? "block" : "hidden"} absolute left-1/2 top-full z-10 -translate-x-1/2 pt-3`}>
                  <ul
                    className={`overflow-hidden rounded-[10px] border border-t-4 border-border border-t-primary bg-white py-2 shadow-[0_18px_40px_rgb(23_23_23/0.16)] ${
                      item.href === "/blog" ? "w-[25rem]" : "w-[17rem]"
                    }`}
                  >
                    {item.children.map((child, index) => (
                      <li
                        key={child.label}
                        className={index === item.children!.length - 1 ? "mt-2 border-t border-border pt-2" : ""}
                      >
                        <Link
                          href={child.href}
                          onClick={() => setOpen(null)}
                          className={`block px-5 py-2 font-body text-sm font-semibold transition-colors hover:bg-background hover:text-primary ${
                            index === item.children!.length - 1 || pathname === child.href ? "text-primary" : "text-foreground"
                          }`}
                        >
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </>
            ) : null}
          </li>
        );
      })}
    </ul>
  );
}

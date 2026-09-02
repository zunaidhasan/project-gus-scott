import { useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const HASH_NAV = [
  { label: "Approach", href: "/#approach" },
  { label: "Systems", href: "/#systems" },
  { label: "Practice", href: "/#practice" },
  { label: "About", href: "/#about" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <header className="sticky top-0 z-50 border-b border-line/80 bg-paper/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between px-5 md:h-[68px] md:px-10">
        <Link to="/" className="text-[15px] font-semibold tracking-[0.22em]">
          GUS
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {HASH_NAV.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-[13px] font-normal tracking-[0.01em] text-muted transition-colors hover:text-ink"
            >
              {item.label}
            </a>
          ))}
          <Link
            to="/contact"
            className={cn(
              "text-[13px] font-normal tracking-[0.01em] text-muted transition-colors hover:text-ink",
              pathname === "/contact" && "text-ink",
            )}
          >
            Contact
          </Link>
        </nav>

        <button
          type="button"
          className="flex size-11 items-center justify-center md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-5" strokeWidth={1.5} /> : <Menu className="size-5" strokeWidth={1.5} />}
        </button>
      </div>

      {open ? (
        <div className="border-t border-line bg-paper md:hidden">
          <nav className="flex flex-col px-5 py-4" aria-label="Mobile">
            {HASH_NAV.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="flex min-h-11 items-center text-[15px] text-ink"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <Link to="/contact" className="flex min-h-11 items-center text-[15px] text-ink" onClick={() => setOpen(false)}>
              Contact
            </Link>
            <Link
              to="/subscribe"
              className="mt-2 flex min-h-11 items-center text-[15px] text-muted"
              onClick={() => setOpen(false)}
            >
              Subscribe
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}

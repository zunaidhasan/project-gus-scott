import { Link } from "@tanstack/react-router";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-[1240px] flex-col items-start justify-between gap-6 px-5 py-8 md:flex-row md:items-center md:px-10">
        <Link to="/" className="text-[13px] font-semibold tracking-[0.2em]">
          GUS
        </Link>
        <div className="flex flex-wrap gap-x-7 gap-y-3">
          <a href="/#approach" className="text-[12.5px] text-muted hover:text-ink">
            Approach
          </a>
          <a href="/#systems" className="text-[12.5px] text-muted hover:text-ink">
            Systems
          </a>
          <a href="/#practice" className="text-[12.5px] text-muted hover:text-ink">
            Practice
          </a>
          <Link to="/contact" className="text-[12.5px] text-muted hover:text-ink">
            Contact
          </Link>
          <Link to="/subscribe" className="text-[12.5px] text-muted hover:text-ink">
            Subscribe
          </Link>
        </div>
        <p className="text-[12px] text-subtle">© 2026 GUS. All rights reserved.</p>
      </div>
    </footer>
  );
}

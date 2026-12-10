import { ArrowUpRight, Menu, X } from "lucide-react";
import { useState } from "react";

const links = [
  { label: "Advisory", href: "#advisory" },
  { label: "Delivery", href: "#delivery" },
  { label: "Products", href: "#products" },
  { label: "Insights", href: "#insights" },
  { label: "About", href: "#about" },
];

function Brand() {
  return (
    <a className="flex items-center gap-2.5" href="#home" aria-label="Qualessa home">
      <span className="grid h-8 w-8 place-items-center rounded-lg bg-navy">
        <span className="relative block h-3.5 w-3.5 rotate-45 rounded-[3px] border-2 border-white">
          <span className="absolute -bottom-1 -right-1 h-2.5 w-2.5 rounded-[2px] border-2 border-blue-400 bg-navy" />
        </span>
      </span>
      <span className="text-[19px] font-semibold tracking-[-0.045em] text-navy">qualessa</span>
    </a>
  );
}

export default function SiteNav() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-line/80 bg-white/95 backdrop-blur">
      <nav
        className="mx-auto flex h-[76px] max-w-[1260px] items-center justify-between px-5 sm:px-8 xl:px-0"
        aria-label="Main navigation"
      >
        <Brand />
        <div className="hidden items-center gap-8 lg:flex">
          {links.map((link) => (
            <a
              className="text-[13px] font-medium text-slate transition-colors hover:text-qualessa"
              href={link.href}
              key={link.label}
            >
              {link.label}
            </a>
          ))}
        </div>
        <a
          className="hidden items-center gap-2 rounded-md bg-qualessa px-4 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-blue-700 sm:inline-flex"
          href="#contact"
        >
          Let&apos;s talk <ArrowUpRight size={15} strokeWidth={2} />
        </a>
        <button
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          className="grid h-10 w-10 place-items-center rounded-md text-navy hover:bg-mist lg:hidden"
          onClick={() => setMenuOpen((open) => !open)}
          type="button"
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </nav>
      {menuOpen && (
        <div className="border-t border-line bg-white px-5 py-3 shadow-card lg:hidden">
          <div className="mx-auto flex max-w-[1260px] flex-col">
            {links.map((link) => (
              <a
                className="border-b border-line/70 py-3 text-sm font-medium text-slate last:border-0"
                href={link.href}
                key={link.label}
                onClick={closeMenu}
              >
                {link.label}
              </a>
            ))}
            <a
              className="mt-3 inline-flex w-fit items-center gap-2 rounded-md bg-qualessa px-4 py-2.5 text-sm font-semibold text-white"
              href="#contact"
              onClick={closeMenu}
            >
              Let&apos;s talk <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

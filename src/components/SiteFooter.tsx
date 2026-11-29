import Link from "next/link";

const exploreLinks = [
  { href: "/", label: "Home" },
  { href: "/tools", label: "Tools" },
  { href: "/blog", label: "Articles" },
];

const siteLinks = [
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Service" },
  { href: "/admin", label: "Admin" },
  { href: "/cookie-policy", label: "Cookie Policy" },
];

export default function SiteFooter() {
  return (
    <footer className="border-t border-line bg-paper-dim">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <p className="font-display text-xl text-ink">elvyy<span className="text-sage">.</span></p>
            <p className="mt-3 max-w-xs text-sm text-ink-soft">Free tools with no limits, and writing worth reading. Built to be useful first.</p>
          </div>
          <div>
            <p className="font-mono text-xs uppercase tracking-wide text-ink-soft">Explore</p>
            <ul className="mt-3 space-y-2 text-sm">
              {exploreLinks.map((link) => (
                <li key={link.href}><Link href={link.href} className="hover:text-sage-deep">{link.label}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-mono text-xs uppercase tracking-wide text-ink-soft">Site</p>
            <ul className="mt-3 space-y-2 text-sm">
              {siteLinks.map((link) => (
                <li key={link.href}><Link href={link.href} className="hover:text-sage-deep">{link.label}</Link></li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-10 flex flex-col gap-3 border-t border-line pt-6 text-xs text-ink-soft sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Elvyy. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-4">
            <p>Every tool on this site is free, with no usage limits.</p>
            <a
              href="https://fazier.com/launches/www.elvyy.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="https://fazier.com/api/v1//public/badges/launch_badges.svg?badge_type=launched&theme=light"
                width={120}
                alt="Fazier badge"
              />
            </a>
            <a
              href="https://twelve.tools"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="https://twelve.tools/badge2-dark.svg"
                alt="Featured on Twelve Tools"
                width={148}
                height={40}
              />
            </a>
            <a
              href="https://startupfa.me/s/elvyy?utm_source=www.elvyy.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="https://startupfa.me/badges/featured-badge.webp"
                alt="Elvyy - Featured on Startup Fame"
                width={171}
                height={54}
              />
            </a>
            <a
              href="https://www.sideprojectors.com/project/115211/elvyy-free-online-tools-and-practical-articles"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="https://www.sideprojectors.com/img/badges/badge_show_black.png"
                alt="Check out Elvyy – Free Online Tools & Practical Articles at @SideProjectors"
                height={40}
              />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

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
            {/* Simple Analytics Badge */}
            <a
              href="https://www.simpleanalytics.com?utm_source=elvyy.com&utm_content=badge"
              referrerPolicy="origin"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="https://simpleanalyticsbadges.com/elvyy.com?background-light=edf3f4&text-light=677779&logo-light=ff4f64&background-dark=2a3638&text-dark=a4bdc0&logo-dark=ff4f64&radius=3&counter=false"
                width={168}
                height={40}
                alt="Simple Analytics"
                loading="lazy"
                referrerPolicy="no-referrer"
                crossOrigin="anonymous"
              />
            </a>
            {/* Fazier Badge */}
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
            {/* Twelve Tools Badge */}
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
            {/* Startup Fame Badge */}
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
            {/* SideProjectors Badge */}
            <a
              href="https://www.sideprojectors.com/project/115211/elvyy-free-online-tools-and-practical-articles"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="https://www.sideprojectors.com/img/badges/badge_show_black.png"
                alt="Check out Elvyy at SideProjectors"
                height={40}
              />
            </a>
            {/* SiteAuditHub Badge */}
            <a
              href="https://www.siteaudithub.com/"
              target="_blank"
              rel="noopener noreferrer"
              title="Free website audit tools"
            >
              <img
                src="https://www.siteaudithub.com/wp-content/themes/siteaudithub-theme-v1.8-1-coAjVNiPX4WKzKyk/assets/badges/siteaudithub-badge-dark.svg"
                alt="Audited by SiteAuditHub"
                width={200}
                height={56}
                loading="lazy"
              />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

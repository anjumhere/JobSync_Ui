const COLUMNS = [
  {
    title: "For candidates",
    links: [
      { label: "Browse jobs", href: "/jobs" },
      { label: "My applications", href: "/applications" },
      { label: "Edit profile", href: "/profile" },
    ],
  },
  {
    title: "For recruiters",
    links: [
      { label: "Post a job", href: "/jobs/new" },
      { label: "Manage jobs", href: "/jobs/manage" },
      { label: "Manage companies", href: "/companies/manage" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "FAQ", href: "/#faq" },
      { label: "Contact", href: "mailto:anjumhere.dev@gmail.com" },
    ],
  },
];

const SOCIALS = [
  {
    label: "GitHub",
    href: "https://github.com/anjumhere",
    external: true,
    icon: (
      <svg
        viewBox="0 0 16 16"
        fill="currentColor"
        className="h-4 w-4"
        aria-hidden="true"
      >
        <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
      </svg>
    ),
  },
  {
    label: "Email",
    href: "mailto:anjumhere.dev@gmail.com",
    external: false,
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-4 w-4"
        aria-hidden="true"
      >
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </svg>
    ),
  },
];

const focusRing =
  "rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e8317f] focus-visible:ring-offset-2 focus-visible:ring-offset-[#051316]";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#051316] text-white/60">
      <div className="h-px bg-gradient-to-r from-transparent via-[#e8317f]/60 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 pb-8 pt-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <a
              href="/"
              className={`inline-flex items-center gap-2.5 ${focusRing}`}
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#e8317f] text-lg font-bold text-white">
                J
              </span>
              <span className="text-xl font-bold tracking-tight text-white">
                Jobsync
              </span>
            </a>

            <p className="mt-4 max-w-xs text-sm leading-relaxed">
              Find your next role or hire your next teammate, all in one place.
            </p>

            <div className="mt-6 flex items-center gap-3">
              {SOCIALS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  {...(social.external && {
                    target: "_blank",
                    rel: "noopener noreferrer",
                  })}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-white/60 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#e8317f]/60 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e8317f]"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {COLUMNS.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-white">
                {column.title}
              </h3>
              <ul className="mt-5 space-y-3">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className={`group inline-flex items-center gap-1.5 text-sm transition-colors duration-200 hover:text-white focus-visible:text-white ${focusRing}`}
                    >
                      {link.label}
                      <span
                        aria-hidden="true"
                        className="-translate-x-1 text-[#e8317f] opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100"
                      >
                        →
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-6 text-sm text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Jobsync. All rights reserved.</p>
          <p>Built for candidates and recruiters.</p>
        </div>
      </div>
    </footer>
  );
}

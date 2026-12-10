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
    title: "Jobsync",
    links: [
      { label: "About", href: "/about" },
      { label: "FAQ", href: "/#faq" },
      { label: "Contact", href: "mailto:anjumhere.dev@gmail.com" },
    ],
  },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-gray-950 text-gray-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div>
            <a href="/" className="text-2xl font-bold text-white">
              Jobsync
            </a>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-gray-400">
              Find your next role or hire your next teammate, all in one place.
            </p>
          </div>

          {COLUMNS.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <h3 className="text-sm font-semibold text-white">
                {column.title}
              </h3>
              <ul className="mt-4 space-y-3">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-gray-400 hover:text-white focus:outline-none focus-visible:text-white focus-visible:underline"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-gray-800 pt-6 text-sm text-gray-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Jobsync. All rights reserved.</p>
          <a
            href="https://github.com/anjumhere"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white focus:outline-none focus-visible:text-white focus-visible:underline"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}

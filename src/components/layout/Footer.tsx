const nav = [
  ["About", "#about"],
  ["Experience", "#experience"],
  ["Projects", "#projects"],
  ["Achievements", "#achievements"],
  ["Organization", "#organization"],
  ["Contact", "#contact"],
];

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="wrap flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between">
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
            {nav.map(([label, href]) => (
              <li key={href}>
                <a href={href} className="transition-colors hover:text-fg">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <p className="meta flex items-center gap-4">
          <span>&copy; {new Date().getFullYear()} Holy&apos;s Portfolio</span>
          <a href="#top" className="transition-colors hover:text-fg">
            Back to top ↑
          </a>
        </p>
      </div>
    </footer>
  );
}

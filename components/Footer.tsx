import Link from "next/link";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#30363d] bg-[#0d1117]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-[#58a6ff]/10 border border-[#58a6ff]/30 flex items-center justify-center font-bold text-[#58a6ff] text-sm">
                MA
              </div>
              <span className="text-[#e6edf3] font-semibold text-sm">
                Mehmet Ak
              </span>
            </div>
            <p className="text-[#8b949e] text-sm leading-relaxed">
              Computer Engineer. Backend geliştirme, dağıtık sistemler ve
              yapay zeka araçları üzerine çalışıyorum.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-[#e6edf3] text-sm font-semibold mb-3">
              Sayfalar
            </h4>
            <ul className="space-y-2 text-sm">
              {[
                { label: "Anasayfa", href: "/" },
                { label: "Blog", href: "/blog" },
                // ...existing code...
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[#8b949e] hover:text-[#58a6ff] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-[#e6edf3] text-sm font-semibold mb-3">
              İletişim
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="mailto:mehmettakuni@gmail.com"
                  className="text-[#8b949e] hover:text-[#58a6ff] transition-colors"
                >
                  mehmettakuni@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/in/mehmetak1/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#8b949e] hover:text-[#58a6ff] transition-colors flex items-center gap-1.5"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="section-divider mb-6" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[#8b949e] text-xs">
            © {year} Mehmet Ak. Tüm hakları saklıdır.
          </p>
          <p className="text-[#8b949e] text-xs">
            Next.js + TailwindCSS ile yapıldı •{" "}
            <span className="text-[#58a6ff]">Vercel</span>&apos;de yayında
          </p>
        </div>
      </div>
    </footer>
  );
}

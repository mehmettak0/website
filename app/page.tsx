import Hero from "@/components/Hero";
import ScrollAnimation from "@/components/ScrollAnimation";
import SkillBadge from "@/components/SkillBadge";
import LanguageBar from "@/components/LanguageBar";

const experience = [
  {
    title: "Software Developer",
    company: "Doğuş Teknoloji",
    subtitle: "Tam Zamanlı — Finans Ekibi (önceki: VDF Sigorta Ekibi)",
    period: "Oca 2025 — Halen",
    location: "İstanbul, Türkiye • Hibrit",
    description:
      "Aktif olarak Finans ekibinde; öncesinde VDF Sigorta ekibinde görev aldım. Clean Architecture, CQRS ve MediatR pattern'leri ile .NET tabanlı mikroservis backend'leri geliştiriyorum. RabbitMQ ile event-driven mesajlaşma, Kubernetes ile container orkestrasyon ve Azure DevOps ile CI/CD pipeline yönetimi yapıyorum.",
    tags: [".NET", "C#", "CQRS", "MediatR", "Clean Architecture", "RabbitMQ", "Kubernetes", "Microsoft Azure", "Scrum"],
  },
  {
    title: "Software Developer",
    company: "Doğuş Teknoloji",
    subtitle: "Stajyer",
    period: "Haz 2024 — Oca 2025",
    location: "Uzaktan • 8 ay",
    description:
      ".NET ve Microsoft Azure teknolojileri üzerine uzaktan staj programı kapsamında backend geliştirme görevleri üstlendim.",
    tags: ["Microsoft Azure", ".NET", "C#"],
  },
  {
    title: "Software Developer",
    company: "VakıfBank",
    subtitle: "Stajyer",
    period: "Tem 2023 — Ağu 2023",
    location: "Ümraniye, İstanbul • 2 ay",
    description:
      "Mobil uygulama ekibinde backend stajı yaptım. SQL Server ve ASP.NET MVC kullanarak backend servisleri geliştirdim; Postman ile API testleri gerçekleştirdim.",
    tags: ["SQL", "ASP.NET MVC", "Postman", "C#"],
  },
  {
    title: "Software Developer",
    company: "Mikromax Mühendislik",
    subtitle: "Stajyer",
    period: "Haz 2022 — Ağu 2022",
    location: "Çekmeköy, İstanbul • 3 ay",
    description:
      "SQL ve C# kullanarak yazılım geliştirme süreçlerine katkıda bulundum.",
    tags: ["SQL", "C#"],
  },
];

const skillCategories = [
  {
    category: "Backend & Mimari",
    skills: [
      { name: ".NET" },
      { name: "C#" },
      { name: "ASP.NET MVC" },
      { name: "RESTful API" },
      { name: "Clean Architecture" },
      { name: "CQRS" },
      { name: "MediatR" },
      { name: "Microservices" },
      { name: "Java" },
      { name: "C" },
    ],
  },
  {
    category: "Database & Mesajlaşma",
    skills: [
      { name: "MSSQL" },
      { name: "PostgreSQL" },
      { name: "Redis" },
      { name: "RabbitMQ" },
      { name: "SQL" },
    ],
  },
  {
    category: "Cloud & DevOps",
    skills: [
      { name: "Microsoft Azure" },
      { name: "Azure DevOps" },
      { name: "Kubernetes" },
      { name: "Docker" },
      { name: "Git" },
      { name: "Postman" },
    ],
  },
  {
    category: "Metodoloji & Diller",
    skills: [
      { name: "Scrum" },
      { name: "Agile Metotları" }
    ],
  },
  {
    category: "AI Tools",
    skills: [
      { name: "ChatGPT" },
      { name: "GitHub Copilot" },
      { name: "Copilot CLI" },
      { name: "Gemini" },
      { name: "Gemini CLI" },
      { name: "Claude" },
      { name: "NotebookLM" },
    ],
  },
];

const education = [
  {
    degree: "Bilgisayar Mühendisliği, Lisans",
    school: "Fatih Sultan Mehmet Vakıf Üniversitesi",
    period: "2019 — 2024",
    description:
      "Yazılım geliştirme, veri yapıları, algoritmalar, işletim sistemleri ve yazılım mimarisi konularında kapsamlı eğitim alarak lisans programını tamamladım.",
  },
];

const hobbies = [
  { icon: "📖", name: "Teknik Okuma" },
  { icon: "�", name: "Koşu" },
  { icon: "✈️", name: "Seyahat" },
  { icon: "⚽", name: "Futbol oynamak/izlemek" },
  { icon: "🎵", name: "Müzik dinlemek" },
];

const languages = [
  { language: "Türkçe", level: "Anadil", percentage: 100 },
  { language: "İngilizce", level: "B1-B2", percentage: 60 },
];

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <Hero />

      {/* About Section */}
      <section id="about" className="py-24 px-4 max-w-6xl mx-auto">
        <ScrollAnimation>
          <div className="grid md:grid-cols-3 gap-12 items-start">
            {/* Profile */}
            <div className="md:col-span-1">
              <div className="sticky top-24">
                <div className="relative w-32 h-32 mb-6">
                  <div className="w-32 h-32 rounded-2xl bg-gradient-to-br from-[#58a6ff] to-[#bc8cff] p-0.5">
                    <div className="w-full h-full rounded-2xl bg-[#161b22] flex items-center justify-center">
                      <span className="text-4xl font-bold gradient-text">MA</span>
                    </div>
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-[#3fb950] border-2 border-[#0d1117]" />
                </div>
                <h2 className="text-xl font-bold text-[#e6edf3] mb-1">Mehmet Ak</h2>
                <p className="text-[#58a6ff] text-sm font-medium mb-4">Computer Engineer</p>
                <div className="space-y-2 text-sm text-[#8b949e]">
                  <div className="flex items-center gap-2"><span>📍</span><span>İstanbul, Türkiye</span></div>
                  <div className="flex items-center gap-2"><span>💼</span><span>Doğuş Teknoloji</span></div>
                  <div className="flex items-center gap-2"><span>🎓</span><span>Bilgisayar Mühendisliği</span></div>
                  <div className="flex items-center gap-2"><span>⏱️</span><span>3+ yıl deneyim</span></div>
                </div>
                <div className="mt-6 flex gap-3">
                  <a href="mailto:mehmettakuni@gmail.com" className="flex-1 text-center px-3 py-2 text-xs rounded-lg bg-[#161b22] border border-[#30363d] text-[#8b949e] hover:border-[#58a6ff] hover:text-[#58a6ff] transition-all">E-mail</a>
                  <a href="https://www.linkedin.com/in/mehmetak1/" target="_blank" rel="noopener noreferrer" className="flex-1 text-center px-3 py-2 text-xs rounded-lg bg-[#58a6ff]/10 border border-[#58a6ff]/30 text-[#58a6ff] hover:bg-[#58a6ff]/20 transition-all">LinkedIn</a>
                </div>
              </div>
            </div>

            {/* About text */}
            <div className="md:col-span-2 space-y-6">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 rounded-lg bg-[#58a6ff]/10 flex items-center justify-center">
                    <span className="text-[#58a6ff] text-sm">👤</span>
                  </div>
                  <h2 className="text-2xl font-bold text-[#e6edf3]">Hakkımda</h2>
                </div>
                <div className="space-y-4 text-[#8b949e] text-sm leading-relaxed">
                  <p>Merhaba! Ben Mehmet. Doğuş Teknoloji&apos;de Software Developer olarak görev yapıyorum. Mikroservis mimarisi, Clean Architecture ve CQRS pattern&apos;leri ile .NET ve C# üzerinde kurumsal backend geliştirme yapıyorum.</p>
                  <p>Microsoft Azure, Azure DevOps, Kubernetes ve RabbitMQ teknolojileriyle finans sektöründe end-to-end çözümler üretiyorum. Önce VDF Sigorta ekibinde, şu an ise Finans ekibinde aktif olarak çalışmaktayım.</p>
                  <p>Yazılım mimarisi ve AI tooling konularına özel ilgi duyuyor; öğrendiklerimi blog yazıları aracılığıyla paylaşıyorum.</p>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4">
                {[{ value: "3+", label: "Yıl Deneyim" }, { value: "4", label: "Şirket" }, { value: "2024", label: "Mezuniyet" }].map((stat) => (
                  <div key={stat.label} className="bg-[#161b22] border border-[#30363d] rounded-xl p-4 text-center">
                    <div className="text-2xl font-bold gradient-text mb-1">{stat.value}</div>
                    <div className="text-xs text-[#8b949e]">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </ScrollAnimation>
      </section>

      <div className="section-divider max-w-6xl mx-auto" />

      {/* Experience Section */}
      <section id="experience" className="py-24 px-4 max-w-6xl mx-auto">
        <ScrollAnimation>
          <div className="flex items-center gap-3 mb-12">
            <div className="w-8 h-8 rounded-lg bg-[#3fb950]/10 flex items-center justify-center">
              <span className="text-[#3fb950] text-sm">💼</span>
            </div>
            <h2 className="text-2xl font-bold text-[#e6edf3]">İş Deneyimi</h2>
          </div>
        </ScrollAnimation>
        <div className="relative">
          <div className="absolute left-4 top-2 bottom-2 w-0.5 timeline-line hidden md:block rounded-full" />
          <div className="space-y-8">
            {experience.map((job, i) => (
              <ScrollAnimation key={`${job.company}-${job.period}`} delay={i * 0.1}>
                <div className="md:pl-16 relative">
                  <div className="absolute left-2 top-4 w-4 h-4 rounded-full bg-[#161b22] border-2 border-[#58a6ff] hidden md:block" />
                  <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6 hover:border-[#58a6ff]/50 transition-all duration-300">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                      <div>
                        <h3 className="text-[#e6edf3] font-semibold text-base">{job.title}</h3>
                        <p className="text-[#58a6ff] text-sm font-medium">{job.company}</p>
                        <p className="text-[#8b949e] text-xs mt-0.5">{job.subtitle}</p>
                      </div>
                      <span className="text-xs text-[#8b949e] bg-[#21262d] px-3 py-1 rounded-full border border-[#30363d] whitespace-nowrap self-start">{job.period}</span>
                    </div>
                    <p className="text-[#8b949e] text-xs mb-3 flex items-center gap-1.5"><span>📍</span>{job.location}</p>
                    <p className="text-[#8b949e] text-sm leading-relaxed mb-4">{job.description}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {job.tags.map((tag) => (
                        <span key={tag} className="px-2 py-0.5 text-xs rounded bg-[#21262d] text-[#58a6ff] border border-[#58a6ff]/20">{tag}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </ScrollAnimation>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider max-w-6xl mx-auto" />

      {/* Skills Section */}
      <section id="skills" className="py-24 px-4 max-w-6xl mx-auto">
        <ScrollAnimation>
          <div className="flex items-center gap-3 mb-12">
            <div className="w-8 h-8 rounded-lg bg-[#bc8cff]/10 flex items-center justify-center">
              <span className="text-[#bc8cff] text-sm">⚡</span>
            </div>
            <h2 className="text-2xl font-bold text-[#e6edf3]">Yetenekler</h2>
          </div>
        </ScrollAnimation>
        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((cat, ci) => (
            <ScrollAnimation key={cat.category} delay={ci * 0.1}>
              <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
                <h3 className="text-[#e6edf3] font-medium text-sm mb-4 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#58a6ff]" />
                  {cat.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((skill, si) => (
                    <SkillBadge key={skill.name} name={skill.name} delay={ci * 0.1 + si * 0.05} />
                  ))}
                </div>
              </div>
            </ScrollAnimation>
          ))}
        </div>
      </section>

      <div className="section-divider max-w-6xl mx-auto" />

      {/* Education Section */}
      <section id="education" className="py-24 px-4 max-w-6xl mx-auto">
        <ScrollAnimation>
          <div className="flex items-center gap-3 mb-12">
            <div className="w-8 h-8 rounded-lg bg-[#d29922]/10 flex items-center justify-center">
              <span className="text-[#d29922] text-sm">🎓</span>
            </div>
            <h2 className="text-2xl font-bold text-[#e6edf3]">Eğitim</h2>
          </div>
        </ScrollAnimation>
        <div className="space-y-4">
          {education.map((edu, i) => (
            <ScrollAnimation key={edu.degree} delay={i * 0.1}>
              <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6 hover:border-[#d29922]/40 transition-all duration-300">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                  <div>
                    <h3 className="text-[#e6edf3] font-semibold text-base">{edu.degree}</h3>
                    <p className="text-[#d29922] text-sm">{edu.school}</p>
                  </div>
                  <div className="flex flex-col items-start sm:items-end gap-1">
                    <span className="text-xs text-[#8b949e] bg-[#21262d] px-3 py-1 rounded-full border border-[#30363d] whitespace-nowrap">{edu.period}</span>
                  </div>
                </div>
                <p className="text-[#8b949e] text-sm leading-relaxed">{edu.description}</p>
              </div>
            </ScrollAnimation>
          ))}
        </div>
      </section>

      <div className="section-divider max-w-6xl mx-auto" />

      {/* Languages & Hobbies */}
      <section className="py-24 px-4 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <ScrollAnimation>
              <div className="flex items-center gap-3 mb-8">
                <div className="w-8 h-8 rounded-lg bg-[#3fb950]/10 flex items-center justify-center">
                  <span className="text-[#3fb950] text-sm">🌍</span>
                </div>
                <h2 className="text-2xl font-bold text-[#e6edf3]">Diller</h2>
              </div>
            </ScrollAnimation>
            <ScrollAnimation delay={0.1}>
              <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6 space-y-5">
                {languages.map((lang, i) => (
                  <LanguageBar key={lang.language} language={lang.language} level={lang.level} percentage={lang.percentage} delay={i * 0.15} />
                ))}
              </div>
            </ScrollAnimation>
          </div>
          <div>
            <ScrollAnimation>
              <div className="flex items-center gap-3 mb-8">
                <div className="w-8 h-8 rounded-lg bg-[#bc8cff]/10 flex items-center justify-center">
                  <span className="text-[#bc8cff] text-sm">🎯</span>
                </div>
                <h2 className="text-2xl font-bold text-[#e6edf3]">Hobiler</h2>
              </div>
            </ScrollAnimation>
            <ScrollAnimation delay={0.1}>
              <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
                <div className="grid grid-cols-3 sm:grid-cols-5 gap-3">
                  {hobbies.map((hobby) => (
                    <div key={hobby.name} className="flex flex-col items-center gap-2 p-3 rounded-xl bg-[#21262d] hover:bg-[#30363d] transition-colors cursor-default group">
                      <span className="text-xl group-hover:scale-125 transition-transform duration-200">{hobby.icon}</span>
                      <span className="text-[#8b949e] text-xs text-center leading-tight group-hover:text-[#e6edf3] transition-colors">{hobby.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollAnimation>
          </div>
        </div>
      </section>

      <div className="section-divider max-w-6xl mx-auto" />

      {/* Contact Section */}
      <section id="contact" className="py-24 px-4 max-w-6xl mx-auto">
        <ScrollAnimation>
          <div className="text-center mb-12">
            <div className="flex items-center gap-3 justify-center mb-4">
              <div className="w-8 h-8 rounded-lg bg-[#58a6ff]/10 flex items-center justify-center">
                <span className="text-[#58a6ff] text-sm">✉️</span>
              </div>
              <h2 className="text-2xl font-bold text-[#e6edf3]">İletişim</h2>
            </div>
            <p className="text-[#8b949e] text-sm max-w-md mx-auto">
              Bir proje üzerinde işbirliği yapmak veya sadece merhaba demek istiyorsanız ulaşmaktan çekinmeyin.
            </p>
          </div>
        </ScrollAnimation>
        <ScrollAnimation delay={0.2}>
          <div className="max-w-xl mx-auto">
            <div className="bg-[#161b22] border border-[#30363d] rounded-2xl p-8 text-center glow">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#58a6ff] to-[#bc8cff] p-0.5 mx-auto mb-6">
                <div className="w-full h-full rounded-2xl bg-[#161b22] flex items-center justify-center">
                  <span className="text-2xl font-bold gradient-text">MA</span>
                </div>
              </div>
              <h3 className="text-[#e6edf3] font-semibold text-xl mb-2">Mehmet Ak</h3>
              <p className="text-[#8b949e] text-sm mb-8">İstanbul, Türkiye • Uzaktan çalışmaya açık</p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <a href="mailto:mehmettakuni@gmail.com" className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#58a6ff] text-[#0d1117] font-semibold text-sm hover:bg-[#79b8ff] transition-all hover:scale-105">
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  E-mail Gönder
                </a>
                <a href="https://www.linkedin.com/in/mehmetak1/" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-[#30363d] text-[#e6edf3] font-semibold text-sm hover:border-[#58a6ff] hover:text-[#58a6ff] transition-all">
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>
                  LinkedIn
                </a>
              </div>
            </div>
          </div>
        </ScrollAnimation>
      </section>
    </>
  );
}


import MediumBlogCard from "@/components/BlogCard";
import ScrollAnimation from "@/components/ScrollAnimation";

export const metadata = {
  title: "Blog — Mehmet Ak",
  description: "Yazılım mühendisliği, mimari kararlar ve teknoloji üzerine kişisel notlar.",
};

export interface MediumPost {
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  tags: string[];
  mediumUrl: string;
  coverIcon: string;
  coverBg: string;
  accentColor: string;
}

const mediumPosts: MediumPost[] = [
  {
    title: "Terminalde AI Dönemi: GitHub Copilot CLI ile Akıllı Terminal",
    excerpt:
      "GitHub Copilot CLI, terminali sadece komut koşturduğunuz bir siyah ekran olmaktan çıkarıp, sizinle konuşan ve iş akışınızı anlayan akıllı bir yardımcıya dönüştürüyor.",
    date: "2026-03-16",
    readTime: "4 dk okuma",
    tags: ["GitHub Copilot", "CLI", "AI Tools"],
    mediumUrl:
      "https://medium.com/@mehmet-ak/terminalde-ai-d%C3%B6nemi-github-copilot-cli-ile-ak%C4%B1ll%C4%B1-terminal-bd1127d746b6",
    coverIcon: "🤖",
    coverBg: "from-[#0d2137] via-[#0d1a2e] to-[#0d1117]",
    accentColor: "#58a6ff",
  },
  {
    title: "EF Core'da Transaction Yönetimi: Veri Tutarlılığının Kalbi",
    excerpt:
      "EF Core'un en kritik konularından Transaction Yönetimi'ne derinlemesine dalıyoruz. ACID prensipleri, implicit/explicit transaction kullanımı ve production sorunlarının çözümü.",
    date: "2026-02-03",
    readTime: "8 dk okuma",
    tags: [".NET", "EF Core", "Database"],
    mediumUrl:
      "https://medium.com/@mehmet-ak/ef-coreda-transaction-y%C3%B6netimi-veri-tutarl%C4%B1l%C4%B1%C4%9F%C4%B1n%C4%B1n-kalbi-3806a01f1283",
    coverIcon: "🗄️",
    coverBg: "from-[#1a0d37] via-[#130d2e] to-[#0d1117]",
    accentColor: "#bc8cff",
  },
  {
    title: "Managing Data Consistency in Microservices",
    excerpt:
      "A practical approach to managing data consistency across microservices using event-driven architecture, meta tables, SQL triggers, and MassTransit + RabbitMQ in .NET.",
    date: "2025-07-27",
    readTime: "11 dk okuma",
    tags: ["Microservices", "RabbitMQ", "Event-Driven"],
    mediumUrl:
      "https://medium.com/@mehmet-ak/managing-data-consistency-in-microservices-a-practical-approach-with-event-driven-architecture-1dcc6a76b890",
    coverIcon: "🔗",
    coverBg: "from-[#0d1a37] via-[#0d1528] to-[#0d1117]",
    accentColor: "#58a6ff",
  },
  {
    title: "Redis ile Caching Dünyasına Giriş: Neden, Nasıl ve Ne Zaman?",
    excerpt:
      "API'larınızın yavaşlığından şikâyetçiyseniz Redis ve caching konusunu derinlemesine inceleyelim. StackExchange.Redis ile .NET üzerinde pratik caching implementasyonu.",
    date: "2025-05-28",
    readTime: "8 dk okuma",
    tags: ["Redis", "Caching", ".NET"],
    mediumUrl:
      "https://medium.com/@mehmet-ak/redis-ile-caching-d%C3%BCnyas%C4%B1na-giri%C5%9F-neden-nas%C4%B1l-ve-ne-zaman-4a9e436c588e",
    coverIcon: "⚡",
    coverBg: "from-[#0d2a0d] via-[#0d1e10] to-[#0d1117]",
    accentColor: "#3fb950",
  },
];

export default function BlogPage() {
  return (
    <div className="min-h-screen pt-24 pb-20 px-4 max-w-6xl mx-auto">
      {/* Header */}
      <ScrollAnimation>
        <div className="mb-16">
          <div className="flex items-center gap-2 text-[#58a6ff] text-sm mb-4 font-mono">
            <span className="text-[#8b949e]">~/</span>blog
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-[#e6edf3] mb-4 tracking-tight">
            Blog
          </h1>
          <p className="text-[#8b949e] text-lg max-w-xl">
            Yazılım mühendisliği, mimari kararlar ve teknoloji üzerine kişisel notlar.
          </p>
        </div>
      </ScrollAnimation>

      {/* Stats bar */}
      <ScrollAnimation delay={0.1}>
        <div className="flex flex-wrap items-center gap-4 mb-10 pb-6 border-b border-[#30363d]">
          <span className="text-[#8b949e] text-sm">
            <span className="text-[#e6edf3] font-medium">{mediumPosts.length}</span> yazı
          </span>
          <span className="text-[#30363d]">•</span>
          <span className="flex items-center gap-1.5 text-sm text-[#8b949e]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#58a6ff]" />
            Yazılım &amp; AI üzerine kişisel notlar
          </span>
          <span className="text-[#30363d]">•</span>
          <a
            href="https://medium.com/@mehmet-ak"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-sm text-[#8b949e] hover:text-[#58a6ff] transition-colors"
          >
            <span>📝</span>
            Medium&apos;da takip et
          </a>
        </div>
      </ScrollAnimation>

      {/* Blog Posts Grid */}
      <div className="grid sm:grid-cols-2 gap-6">
        {mediumPosts.map((post, i) => (
          <ScrollAnimation key={post.mediumUrl} delay={i * 0.07}>
            <MediumBlogCard post={post} />
          </ScrollAnimation>
        ))}
      </div>
    </div>
  );
}

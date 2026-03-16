import type { MediumPost } from "@/app/blog/page";

interface BlogCardProps {
  post: MediumPost;
}

const tagColors = [
  "bg-[#58a6ff]/10 text-[#58a6ff] border-[#58a6ff]/20",
  "bg-[#bc8cff]/10 text-[#bc8cff] border-[#bc8cff]/20",
  "bg-[#3fb950]/10 text-[#3fb950] border-[#3fb950]/20",
  "bg-[#d29922]/10 text-[#d29922] border-[#d29922]/20",
];

export default function MediumBlogCard({ post }: BlogCardProps) {
  const formattedDate = post.date
    ? new Date(post.date).toLocaleDateString("tr-TR", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "";

  return (
    <a
      href={post.mediumUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="group block"
    >
      <article className="h-full bg-[#161b22] border border-[#30363d] rounded-xl overflow-hidden hover:border-[#58a6ff]/50 hover:shadow-xl hover:shadow-[#58a6ff]/5 transition-all duration-300 hover:-translate-y-1">

        {/* Cover area */}
        <div
          className={`relative h-44 bg-gradient-to-br ${post.coverBg} flex flex-col items-center justify-center gap-3 overflow-hidden`}
        >
          {/* Subtle grid pattern */}
          <div
            className="absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage:
                "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
              backgroundSize: "32px 32px",
            }}
          />
          {/* Icon */}
          <span className="text-5xl relative z-10 drop-shadow-lg group-hover:scale-110 transition-transform duration-300">
            {post.coverIcon}
          </span>
          {/* Medium badge */}
          <div className="absolute top-3 right-3 flex items-center gap-1.5 bg-[#0d1117]/70 backdrop-blur-sm border border-[#30363d] rounded-full px-2.5 py-1">
            <span className="text-[10px] text-[#8b949e] font-medium tracking-wider uppercase">
              Medium
            </span>
            <span className="text-[#8b949e] text-xs">↗</span>
          </div>
          {/* Accent bottom line */}
          <div
            className="absolute bottom-0 left-0 right-0 h-0.5 opacity-60 group-hover:opacity-100 transition-opacity duration-300"
            style={{ backgroundColor: post.accentColor }}
          />
        </div>

        <div className="p-5">
          {/* Date & read time */}
          <div className="flex items-center gap-3 mb-3">
            <time className="text-xs text-[#8b949e]">{formattedDate}</time>
            <span className="text-[#30363d]">•</span>
            <span className="text-xs text-[#8b949e]">{post.readTime}</span>
          </div>

          {/* Title */}
          <h3 className="text-[#e6edf3] font-semibold text-base mb-2 group-hover:text-[#58a6ff] transition-colors duration-200 line-clamp-2 leading-snug">
            {post.title}
          </h3>

          {/* Excerpt */}
          <p className="text-[#8b949e] text-sm leading-relaxed line-clamp-2 mb-4">
            {post.excerpt}
          </p>

          {/* Tags + read arrow */}
          <div className="flex items-center justify-between gap-2 mt-auto">
            <div className="flex flex-wrap gap-1.5">
              {post.tags.slice(0, 3).map((tag, i) => (
                <span
                  key={tag}
                  className={`px-2 py-0.5 rounded text-xs border ${tagColors[i % tagColors.length]}`}
                >
                  {tag}
                </span>
              ))}
            </div>
            <span className="text-xs text-[#8b949e] group-hover:text-[#58a6ff] transition-colors whitespace-nowrap flex items-center gap-1">
              Oku <span>→</span>
            </span>
          </div>
        </div>
      </article>
    </a>
  );
}

import { getPostBySlug, getAllSlugs } from "@/lib/markdown";
import { notFound } from "next/navigation";
import Link from "next/link";

export async function generateStaticParams() {
  const slugs = getAllSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  try {
    const post = await getPostBySlug(slug);
    return {
      title: `${post.title} — Mehmet Ak Blog`,
      description: post.excerpt || `${post.title} hakkında blog yazısı.`,
    };
  } catch {
    return { title: "Yazı Bulunamadı" };
  }
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  let post;
  try {
    post = await getPostBySlug(slug);
  } catch {
    notFound();
  }

  const formattedDate = post.date
    ? new Date(post.date).toLocaleDateString("tr-TR", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "";

  return (
    <div className="min-h-screen pt-24 pb-20 px-4">
      <article className="max-w-3xl mx-auto">
        {/* Back */}
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-[#8b949e] text-sm hover:text-[#58a6ff] transition-colors mb-10 group"
        >
          <svg
            className="w-4 h-4 group-hover:-translate-x-1 transition-transform"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path d="M7 2L1 8l6 6M1 8h14" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Blog&apos;a dön
        </Link>

        {/* Header */}
        <header className="mb-12">
          {/* Tags */}
          {post.tags && post.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-4">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-0.5 text-xs rounded bg-[#58a6ff]/10 text-[#58a6ff] border border-[#58a6ff]/20"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          <h1 className="text-3xl sm:text-4xl font-bold text-[#e6edf3] mb-4 leading-tight">
            {post.title}
          </h1>

          {post.excerpt && (
            <p className="text-[#8b949e] text-lg leading-relaxed mb-6">
              {post.excerpt}
            </p>
          )}

          <div className="flex items-center gap-4 pb-8 border-b border-[#30363d]">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#58a6ff] to-[#bc8cff] flex items-center justify-center text-xs font-bold text-white">
                MA
              </div>
              <div>
                <div className="text-[#e6edf3] text-sm font-medium">
                  Mehmet Ak
                </div>
                <time className="text-[#8b949e] text-xs">{formattedDate}</time>
              </div>
            </div>
            <span className="text-[#30363d]">•</span>
            <span className="text-[#8b949e] text-xs">5 dk okuma</span>
          </div>
        </header>

        {/* Content */}
        <div
          className="prose prose-invert max-w-none prose-headings:font-bold prose-headings:tracking-tight prose-a:no-underline prose-img:rounded-xl prose-img:border prose-img:border-[#30363d]"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />

        {/* Footer */}
        <div className="mt-16 pt-8 border-t border-[#30363d]">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#58a6ff] to-[#bc8cff] flex items-center justify-center text-sm font-bold text-white">
                MA
              </div>
              <div>
                <div className="text-[#e6edf3] text-sm font-medium">
                  Mehmet Ak
                </div>
                <a
                  href="https://www.linkedin.com/in/mehmetak1/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#58a6ff] text-xs hover:underline"
                >
                  LinkedIn'de takip et
                </a>
              </div>
            </div>
            <Link
              href="/blog"
              className="px-5 py-2 rounded-xl border border-[#30363d] text-[#8b949e] text-sm hover:border-[#58a6ff] hover:text-[#58a6ff] transition-all"
            >
              ← Tüm yazılar
            </Link>
          </div>
        </div>
      </article>
    </div>
  );
}

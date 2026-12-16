import React, { useEffect, useState } from "react";
import {
  Search,
  Calendar,
  Clock,
  Linkedin,
  Instagram,
  ArrowUpRight,
  X,
  ChevronRight,
  ChevronLeft,
  ShieldCheck,
} from "lucide-react";

import { fetchArticles } from "../../api/articles";
import { fetchTinklarastisSettings } from "../../api/tinklarastis";
import {
  articleLinkedInPost,
  resolveArticleImage,
} from "../../data/blogArticles";
import { FALLBACK_TINKLARASTIS } from "../../data/pageChrome";
import { Article } from "../../types";

function handleArticleImageError(
  event: React.SyntheticEvent<HTMLImageElement>,
  slug: string,
) {
  const img = event.currentTarget;
  const next = resolveArticleImage(slug);
  if (img.dataset.fallbackApplied === "1" || img.src.endsWith(next)) {
    img.src = "/construction_steel_site.jpg";
    return;
  }
  img.dataset.fallbackApplied = "1";
  img.src = next;
}

interface Props {
  onOpenAnalysisModal: () => void;
  articleSlug?: string;
  onOpenArticle?: (slug: string) => void;
  onCloseArticle?: () => void;
}

export function TinklarastisView({
  onOpenAnalysisModal,
  articleSlug,
  onOpenArticle,
  onCloseArticle,
}: Props) {
  const [articles, setArticles] = useState<Article[]>([]);
  const [page, setPage] = useState(FALLBACK_TINKLARASTIS);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string>("visi");
  const [searchQuery, setSearchQuery] = useState<string>("");

  useEffect(() => {
    let cancelled = false;

    Promise.all([fetchArticles(), fetchTinklarastisSettings()])
      .then(([data, settings]) => {
        if (cancelled) return;
        setArticles(data);
        setPage(settings);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const openArticle = (article: Article) => {
    onOpenArticle?.(article.id);
  };

  const closeArticle = () => {
    onCloseArticle?.();
  };

  const filteredArticles = articles.filter((article) => {
    const matchesCategory =
      selectedCategory === "visi" || article.categorySlug === selectedCategory;
    const matchesSearch =
      article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.author.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  if (articleSlug) {
    const article = articles.find((item) => item.id === articleSlug);
    const related = articles
      .filter((item) => item.id !== articleSlug)
      .slice(0, 3);

    if (loading) {
      return (
        <div className="bg-slate-50 min-h-screen">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 py-24 text-center text-sm font-medium text-slate-500">
            Kraunamas straipsnis...
          </div>
        </div>
      );
    }

    if (!article) {
      return (
        <div className="bg-slate-50 min-h-screen">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 py-24 text-center space-y-4">
            <h1 className="text-2xl font-bold text-slate-900">
              Straipsnis nerastas
            </h1>
            <p className="text-sm text-slate-500">
              Šis įrašas nebeegzistuoja arba nuoroda pasikeitė.
            </p>
            <a
              href="/tinklarastis"
              onClick={(event) => {
                event.preventDefault();
                closeArticle();
              }}
              className="inline-flex items-center gap-1 text-sm font-medium text-[#54620b] hover:text-slate-950"
            >
              <ChevronLeft className="w-4 h-4" />
              Grįžti į tinklaraštį
            </a>
          </div>
        </div>
      );
    }

    return (
      <article className="bg-white min-h-screen pb-24">
        <div className="relative h-64 md:h-[420px] bg-slate-900 overflow-hidden">
          <img
            src={article.image}
            alt={article.title}
            className="w-full h-full object-cover"
            onError={(event) => handleArticleImageError(event, article.id)}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/45 to-slate-950/15" />
          <div className="absolute inset-0 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-end pb-8 md:pb-12">
            <a
              href="/tinklarastis"
              onClick={(event) => {
                event.preventDefault();
                closeArticle();
              }}
              className="inline-flex items-center gap-1 text-xs font-medium text-white/80 hover:text-white mb-4 w-fit"
            >
              <ChevronLeft className="w-4 h-4" />
              Tinklaraštis
            </a>
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#b8cd33] mb-3">
              <span className="bg-[#b8cd33]/20 border border-[#b8cd33]/40 px-2.5 py-1 rounded-sm">
                {article.category}
              </span>
              <span className="text-white/70">{article.date}</span>
              <span className="text-white/40">•</span>
              <span className="text-white/70">{article.readTime}</span>
            </div>
            <h1 className="text-2xl md:text-4xl font-semibold leading-tight text-white max-w-3xl">
              {article.title}
            </h1>
          </div>
        </div>

        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
            <div className="flex items-center space-x-3">
              <div className="w-11 h-11 rounded-sm bg-slate-900 text-[#b8cd33] font-bold flex items-center justify-center text-sm">
                {article.author.charAt(0)}
              </div>
              <div>
                <div className="text-sm font-bold text-slate-900">
                  {article.author}
                </div>
                <div className="text-xs text-slate-500">{article.authorRole}</div>
              </div>
            </div>
            {articleLinkedInPost(article.linkedinUrl) && (
              <a
                href={article.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-1.5 text-slate-800 bg-white border border-[#C9CED6] px-3 py-1.5 rounded-sm text-xs font-medium hover:border-slate-900 transition-colors"
              >
                <Linkedin className="w-3.5 h-3.5" />
                <span>LinkedIn įrašas</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            )}
          </div>

          <p className="text-lg font-semibold text-slate-800 leading-relaxed">
            {article.content.intro}
          </p>

          {article.content.keyPoints?.length > 0 && (
            <div className="bg-slate-50 p-5 md:p-6 rounded-sm border border-slate-200 space-y-3">
              <div className="text-xs font-semibold text-slate-900 uppercase tracking-wider flex items-center space-x-2">
                <ShieldCheck className="w-4 h-4 text-[#54620b]" />
                <span>Pagrindiniai akcentai</span>
              </div>
              <ul className="space-y-2">
                {article.content.keyPoints.map((point, idx) => (
                  <li
                    key={idx}
                    className="text-sm text-slate-700 flex items-start space-x-2"
                  >
                    <span className="text-[#54620b] font-medium">✓</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="space-y-5 text-base text-slate-700 leading-relaxed">
            {article.content.paragraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          {article.content.quote && (
            <blockquote className="border-l-2 border-[#b8cd33] pl-4 py-2 bg-[#F6F7F9] space-y-1">
              <p className="italic text-slate-900 font-medium">
                „{article.content.quote.text}“
              </p>
              <footer className="text-xs text-slate-600 font-bold">
                — {article.content.quote.author}
              </footer>
            </blockquote>
          )}

          <div className="pt-6 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-xs text-slate-500">
              Šaltinis: UAB „HELSTOMM GROUP“ oficialios naujienos
            </p>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <button
                type="button"
                onClick={onOpenAnalysisModal}
                className="bg-[#b8cd33] hover:bg-[#a6ba2a] text-slate-950 font-medium px-5 py-2.5 rounded-sm text-sm transition-colors"
              >
                Užsakyti projekto analizę
              </button>
              <a
                href="/tinklarastis"
                onClick={(event) => {
                  event.preventDefault();
                  closeArticle();
                }}
                className="inline-flex items-center justify-center bg-slate-100 hover:bg-slate-200 text-slate-800 font-medium px-4 py-2.5 rounded-sm text-sm transition-colors"
              >
                Grįžti į tinklaraštį
              </a>
            </div>
          </div>

          {related.length > 0 && (
            <div className="pt-4 space-y-4">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500">
                Kiti straipsniai
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {related.map((item) => (
                  <a
                    key={item.id}
                    href={`/tinklarastis/${item.id}`}
                    onClick={(event) => {
                      event.preventDefault();
                      openArticle(item);
                    }}
                    className="group rounded-sm border border-slate-200 overflow-hidden bg-white hover:border-slate-300 transition-colors"
                  >
                    <img
                      src={item.image}
                      alt=""
                      className="w-full h-28 object-cover"
                      onError={(event) =>
                        handleArticleImageError(event, item.id)
                      }
                    />
                    <div className="p-3 space-y-1">
                      <div className="text-[11px] text-slate-500">
                        {item.date}
                      </div>
                      <div className="text-sm font-bold text-slate-900 group-hover:text-[#54620b] leading-snug line-clamp-2">
                        {item.title}
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </article>
    );
  }

  return (
    <div className="bg-slate-50 min-h-screen pb-24">
      <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
        <h1 className="text-3xl md:text-5xl font-semibold tracking-tight text-slate-900">
          {page.title}
        </h1>
        {loading && (
          <div className="text-center py-10 text-sm font-medium text-slate-500">
            Kraunami straipsniai...
          </div>
        )}

        {/* Search & Category Filter Section */}
        <div className="bg-white p-6 rounded-sm border border-slate-200/80 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            {/* Search Input */}
            <div className="relative flex-1 max-w-md">
              <Search className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder={page.searchPlaceholder}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-sm text-sm focus:outline-none focus:ring-2 focus:ring-[#b8cd33] transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Social Media Links */}
            <div className="flex flex-wrap items-center gap-2">
              <a
                href={page.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-1.5 text-xs font-medium text-sky-700 bg-sky-50 hover:bg-sky-100 border border-sky-200 px-3.5 py-2.5 rounded-sm transition-colors"
              >
                <Linkedin className="w-4 h-4 text-slate-800" />
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>

              <a
                href={page.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-1.5 text-xs font-medium text-pink-700 bg-pink-50 hover:bg-pink-100 border border-pink-200 px-3.5 py-2.5 rounded-sm transition-colors"
              >
                <Instagram className="w-4 h-4 text-pink-600" />
                <span>Instagram</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Category Tabs */}
          <div className="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-none">
            {page.categories.map((cat) => (
              <button
                key={cat.slug}
                onClick={() => setSelectedCategory(cat.slug)}
                className={`px-4 py-2 rounded-sm text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  selectedCategory === cat.slug
                    ? "bg-slate-950 text-[#b8cd33]"
                    : "bg-slate-100 hover:bg-slate-200 text-slate-700"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6 lg:gap-8">
          {filteredArticles.map((article) => (
            <a
              key={article.id}
              href={`/tinklarastis/${article.id}`}
              onClick={(event) => {
                event.preventDefault();
                openArticle(article);
              }}
              className="bg-white rounded-sm border border-slate-200/90 overflow-hidden transition-all duration-200 flex flex-col justify-between group cursor-pointer hover:border-slate-300"
            >
              <div>
                <div className="relative h-36 sm:h-48 overflow-hidden bg-slate-100">
                  <img
                    src={article.image}
                    alt=""
                    className="w-full h-full object-cover transition-transform duration-300"
                    onError={(event) =>
                      handleArticleImageError(event, article.id)
                    }
                  />
                  <div className="absolute top-2 left-2 sm:top-3 sm:left-3 bg-slate-900/90 text-[#b8cd33] text-[9px] sm:text-[11px] font-medium px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-sm">
                    {article.category}
                  </div>
                </div>

                <div className="p-3 sm:p-6 space-y-2 sm:space-y-3">
                  <div className="flex items-center gap-2 sm:gap-3 text-[10px] sm:text-xs text-slate-500 font-medium whitespace-nowrap">
                    <span className="inline-flex items-center gap-1 shrink-0">
                      <Calendar className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-slate-400 shrink-0" />
                      <span>{article.date}</span>
                    </span>
                    <span className="text-slate-300">•</span>
                    <span className="inline-flex items-center gap-1 shrink-0">
                      <Clock className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-slate-400 shrink-0" />
                      <span>{article.readTime}</span>
                    </span>
                  </div>

                  <h3 className="text-xs sm:text-lg font-bold text-slate-900 group-hover:text-[#54620b] transition-colors line-clamp-2 leading-snug">
                    {article.title}
                  </h3>

                  <p className="text-slate-600 text-[11px] sm:text-xs leading-relaxed line-clamp-2 sm:line-clamp-3">
                    {article.excerpt}
                  </p>
                </div>
              </div>

              <div className="px-3 pb-3 sm:px-6 sm:pb-6 pt-2 border-t border-slate-100 flex items-center justify-between">
                <div className="flex items-center space-x-1.5 sm:space-x-2 min-w-0">
                  <div className="w-5 h-5 sm:w-7 sm:h-7 rounded-sm bg-slate-100 text-slate-700 font-bold flex items-center justify-center text-[9px] sm:text-xs shrink-0">
                    {article.author.charAt(0)}
                  </div>
                  <span className="text-[10px] sm:text-xs font-semibold text-slate-700 truncate">
                    {article.author}
                  </span>
                </div>

                <span className="text-[10px] sm:text-xs font-medium text-[#54620b] group-hover:text-slate-950 flex items-center space-x-0.5 sm:space-x-1 group-hover:translate-x-1 transition-all shrink-0 ml-1">
                  <span>{page.readCta}</span>
                  <ChevronRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                </span>
              </div>
            </a>
          ))}
        </div>

        {!loading && filteredArticles.length === 0 && (
          <div className="text-center py-16 bg-white rounded-sm border border-slate-200">
            <Search className="w-10 h-10 text-slate-300 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-slate-900">
              {page.emptyTitle}
            </h3>
            <p className="text-sm text-slate-500 mt-1">{page.emptyIntro}</p>
            <button
              onClick={() => {
                setSelectedCategory(page.categories[0]?.slug || "visi");
                setSearchQuery("");
              }}
              className="mt-4 px-4 py-2 bg-[#b8cd33] text-slate-950 font-medium text-xs rounded-sm"
            >
              {page.emptyCta}
            </button>
          </div>
        )}

        {/* Bottom Banner - Connect with LinkedIn, Instagram & Contact */}
        <div className="bg-slate-900 text-white rounded-sm p-8 md:p-12 border border-[#C9CED6] flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-3 text-center md:text-left max-w-2xl">
            <div className="inline-flex items-center space-x-3 text-xs font-medium uppercase tracking-wider text-[#b8cd33]">
              <span className="flex items-center space-x-1">
                <Linkedin className="w-4 h-4 fill-current" />
                <span>LinkedIn</span>
              </span>
              <span className="text-slate-500">•</span>
              <span className="flex items-center space-x-1">
                <Instagram className="w-4 h-4" />
                <span>Instagram</span>
              </span>
            </div>
            <h3 className="text-2xl md:text-3xl font-semibold text-white">
              {page.followTitle}
            </h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              {page.followIntro}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full md:w-auto">
            <a
              href={page.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 shrink-0 items-center justify-center gap-2 whitespace-nowrap border border-white text-white hover:bg-white hover:text-slate-950 font-medium px-5 rounded-sm text-sm transition-colors"
            >
              <Linkedin className="w-4 h-4 fill-current" />
              <span>LinkedIn</span>
            </a>

            <a
              href={page.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 shrink-0 items-center justify-center gap-2 whitespace-nowrap border border-white text-white hover:bg-white hover:text-slate-950 font-medium px-5 rounded-sm text-sm transition-colors"
            >
              <Instagram className="w-4 h-4" />
              <span>Instagram</span>
            </a>

            <button
              onClick={onOpenAnalysisModal}
              className="inline-flex h-11 shrink-0 items-center justify-center whitespace-nowrap bg-[#b8cd33] hover:bg-[#a6ba2a] text-slate-950 font-medium px-5 rounded-sm text-sm transition-colors"
            >
              {page.followCta}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

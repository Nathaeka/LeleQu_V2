import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { useApp } from '../../context/AppContext.jsx';
import { ArticleCard } from '../../components/articles/ArticleCard.jsx';
import { ScrollReveal } from '../../components/common/ScrollReveal.jsx';
import {
  Search,
  BookOpen,
  User,
  AlertCircle,
  RefreshCw,
} from 'lucide-react';

export const ArticlesPage = () => {
  const { articles, loadingArticles, errorArticles, fetchArticles } = useApp();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { label: 'Semua Kategori', value: 'all' },
    { label: 'Teknik Budidaya', value: 'Teknik' },
    { label: 'Kualitas Air', value: 'Kualitas' },
    { label: 'Pakan & Nutrisi', value: 'Pakan' },
    { label: 'Panen & Distribusi', value: 'Panen' },
  ];

  const publishedArticles = useMemo(() => {
    return articles.filter((a) => a.status === 'published' || !a.status);
  }, [articles]);

  const filteredArticles = useMemo(() => {
    return publishedArticles.filter((art) => {
      const matchSearch =
        art.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        art.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (art.author && art.author.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchCategory =
        selectedCategory === 'all' ||
        art.category.toLowerCase().includes(selectedCategory.toLowerCase());

      return matchSearch && matchCategory;
    });
  }, [publishedArticles, searchQuery, selectedCategory]);

  const featuredArticle = publishedArticles[0];

  const handleSelectArticle = (art) => {
    navigate(`/articles/${art.slug}`);
  };

  return (
    <div className="bg-white pb-20 overflow-x-hidden">
      {/* 1. PAGE HEADER */}
      <section className="bg-[#F3F5F4] border-b border-[#D8DFDC] py-12 lg:py-14">
        <ScrollReveal direction="up" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <div className="w-10 h-0.5 bg-[#C58B2B]" />
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0E342D]">
            Wawasan & Panduan Budidaya Ikan Lele
          </h1>
          <p className="text-sm sm:text-base text-[#52605C] max-w-2xl leading-relaxed">
            Kumpulan artikel edukasi seputar pengelolaan kolam, kualitas air, nutrisi pakan, dan standar panen
            yang disusun langsung oleh Tim LeleQu.
          </p>
        </ScrollReveal>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-8">
        {/* 2. LOADING STATE */}
        {loadingArticles && (
          <section>
            <div className="p-12 text-center bg-white rounded-lg border border-[#D8DFDC] space-y-4">
              <RefreshCw className="w-7 h-7 text-[#1B5E50] animate-spin mx-auto" />
              <div className="space-y-1">
                <h3 className="text-base font-bold text-[#18201E]">Memuat Artikel Edukasi...</h3>
                <p className="text-xs text-[#52605C]">
                  Mengambil data artikel budidaya ikan lele dari server LeleQu.
                </p>
              </div>
            </div>
          </section>
        )}

        {/* 3. ERROR STATE */}
        {!loadingArticles && errorArticles && (
          <section>
            <div className="p-8 sm:p-10 text-center bg-red-50/70 border border-red-200 rounded-lg space-y-4 max-w-xl mx-auto">
              <div className="w-11 h-11 rounded-lg bg-red-100 text-red-600 flex items-center justify-center mx-auto">
                <AlertCircle className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h3 className="text-base font-bold text-red-900">Gagal Mengambil Data Artikel</h3>
                <p className="text-xs text-red-700 leading-relaxed">
                  Kendala koneksi: {errorArticles}.
                </p>
              </div>
              <button
                onClick={fetchArticles}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#1B5E50] hover:bg-[#0E342D] text-white text-xs font-semibold rounded-lg transition-colors"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Muat Ulang Artikel</span>
              </button>
            </div>
          </section>
        )}

        {/* 4. FEATURED SPOTLIGHT ARTICLE */}
        {!loadingArticles && !errorArticles && !searchQuery && selectedCategory === 'all' && featuredArticle && (
          <section>
            <ScrollReveal direction="up" delay={0.05}>
              <div
                onClick={() => handleSelectArticle(featuredArticle)}
                className="group cursor-pointer bg-white rounded-lg border border-[#D8DFDC] hover:border-[#1B5E50] overflow-hidden transition-colors grid grid-cols-1 lg:grid-cols-12"
              >
              <div className="lg:col-span-7 aspect-16/10 lg:aspect-auto relative bg-[#F3F5F4] border-b lg:border-b-0 lg:border-r border-[#D8DFDC] overflow-hidden">
                <img
                  src={featuredArticle.thumbnail}
                  alt={featuredArticle.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.src = '/assets/foto/kolam_lele_8e878a5c.jpeg';
                  }}
                />
              </div>

              <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-2.5 text-xs">
                    <span className="px-2 py-0.5 rounded bg-[#FBF5E6] border border-[#C58B2B]/30 font-semibold text-[#926411]">
                      Artikel Pilihan
                    </span>
                    <span className="font-semibold text-[#1B5E50]">{featuredArticle.category}</span>
                    <span className="text-[#52605C]">{featuredArticle.published_at}</span>
                  </div>

                  <h2 className="text-xl sm:text-2xl font-bold text-[#0E342D] group-hover:text-[#1B5E50] transition-colors leading-snug">
                    {featuredArticle.title}
                  </h2>

                  <p className="text-sm text-[#52605C] line-clamp-4 leading-relaxed">
                    {featuredArticle.content}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#D8DFDC] flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2 text-[#18201E] font-medium">
                    <User className="w-4 h-4 text-[#1B5E50]" />
                    <span>{featuredArticle.author}</span>
                  </div>
                  <span className="font-semibold text-[#1B5E50] group-hover:text-[#0E342D] transition-colors">
                    Baca selengkapnya
                  </span>
                </div>
              </div>
              </div>
            </ScrollReveal>
          </section>
        )}

        {/* 5. TOOLBAR (SEARCH & FILTER) */}
        {!loadingArticles && !errorArticles && (
          <section>
            <ScrollReveal direction="up" delay={0.08} className="bg-[#F3F5F4] p-5 rounded-lg border border-[#D8DFDC]">
              <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-4">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-[#52605C] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Cari artikel, pengelolaan kolam, kualitas air, pakan..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-white border border-[#D8DFDC] text-sm text-[#18201E] placeholder:text-[#52605C] focus:outline-none focus:border-[#1B5E50]"
                  />
                </div>

                <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0 scrollbar-none">
                  {categories.map((c) => {
                    const active = selectedCategory === c.value;
                    return (
                      <button
                        key={c.value}
                        onClick={() => setSelectedCategory(c.value)}
                        className={`relative px-3.5 py-2 text-xs rounded-lg font-medium whitespace-nowrap transition-colors shrink-0 cursor-pointer ${
                          active
                            ? 'text-white font-semibold'
                            : 'bg-white text-[#52605C] hover:text-[#0E342D] border border-[#D8DFDC]'
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="articleCategoryFilter"
                            transition={{ type: 'spring', stiffness: 440, damping: 34 }}
                            className="absolute inset-0 bg-[#0E342D] rounded-lg"
                          />
                        )}
                        <span className="relative z-10">{c.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </ScrollReveal>
          </section>
        )}

        {/* 6. ARTICLES GRID / EMPTY STATE */}
        {!loadingArticles && !errorArticles && (
          <section>
            {filteredArticles.length === 0 ? (
              <ScrollReveal direction="fade" className="bg-white rounded-lg p-12 text-center border border-[#D8DFDC] space-y-4 max-w-md mx-auto">
                <div className="w-11 h-11 rounded-lg bg-[#F3F5F4] text-[#52605C] flex items-center justify-center mx-auto">
                  <BookOpen className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-[#18201E]">Belum Ada Artikel yang Sesuai</h3>
                <p className="text-xs text-[#52605C]">
                  Tidak ditemukan artikel dengan kata kunci "{searchQuery}" pada kategori yang dipilih.
                </p>
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('all');
                  }}
                  className="px-4 py-2 text-xs font-semibold bg-[#1B5E50] text-white rounded-lg hover:bg-[#0E342D] transition-colors"
                >
                  Reset Filter Pencarian
                </button>
              </ScrollReveal>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredArticles.map((art, idx) => (
                  <ScrollReveal key={art.id} direction="up" delay={(idx % 3) * 0.07}>
                    <ArticleCard
                      article={art}
                      onSelect={handleSelectArticle}
                    />
                  </ScrollReveal>
                ))}
              </div>
            )}
          </section>
        )}
      </div>
    </div>
  );
};

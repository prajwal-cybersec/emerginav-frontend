import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { useAccessibility } from '../contexts/AccessibilityContext';
import { documents, CATEGORY_META, type DocumentCategory } from '../data/documentsData';
import { Search, FileText, ChevronRight, BookOpen } from 'lucide-react';

const ALL_CATEGORIES = Object.entries(CATEGORY_META) as [DocumentCategory, typeof CATEGORY_META[DocumentCategory]][];

const COLOR_MAP: Record<string, { card: string; badge: string; icon: string }> = {
  blue:   { card: 'border-blue-200   hover:border-blue-400   hover:shadow-blue-100',   badge: 'bg-blue-50   text-blue-700   border-blue-200',   icon: 'bg-blue-50   text-blue-600'   },
  purple: { card: 'border-purple-200 hover:border-purple-400 hover:shadow-purple-100', badge: 'bg-purple-50 text-purple-700 border-purple-200', icon: 'bg-purple-50 text-purple-600' },
  teal:   { card: 'border-teal-200   hover:border-teal-400   hover:shadow-teal-100',   badge: 'bg-teal-50   text-teal-700   border-teal-200',   icon: 'bg-teal-50   text-teal-600'   },
  orange: { card: 'border-orange-200 hover:border-orange-400 hover:shadow-orange-100', badge: 'bg-orange-50 text-orange-700 border-orange-200', icon: 'bg-orange-50 text-orange-600' },
  green:  { card: 'border-green-200  hover:border-green-400  hover:shadow-green-100',  badge: 'bg-green-50  text-green-700  border-green-200',  icon: 'bg-green-50  text-green-600'  },
  cyan:   { card: 'border-cyan-200   hover:border-cyan-400   hover:shadow-cyan-100',   badge: 'bg-cyan-50   text-cyan-700   border-cyan-200',   icon: 'bg-cyan-50   text-cyan-600'   },
  amber:  { card: 'border-amber-200  hover:border-amber-400  hover:shadow-amber-100',  badge: 'bg-amber-50  text-amber-700  border-amber-200',  icon: 'bg-amber-50  text-amber-600'  },
};
const NIGHT_CARD = 'border-slate-700/60 hover:border-cyan-500/50 hover:shadow-cyan-500/10';

export default function DocumentGuide() {
  const navigate = useNavigate();
  const { themeMode } = useAccessibility();
  const isLight = themeMode === 'light';

  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<DocumentCategory | 'all'>('all');

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    return documents.filter((doc) => {
      const matchesCat = activeCategory === 'all' || doc.category === activeCategory;
      const matchesQuery =
        !q ||
        doc.name.toLowerCase().includes(q) ||
        doc.shortDesc.toLowerCase().includes(q) ||
        doc.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [query, activeCategory]);

  // Group filtered by category (maintaining original order)
  const grouped = useMemo(() => {
    const map = new Map<DocumentCategory, typeof documents>();
    ALL_CATEGORIES.forEach(([cat]) => {
      const items = filtered.filter((d) => d.category === cat);
      if (items.length > 0) map.set(cat, items);
    });
    return map;
  }, [filtered]);

  return (
    <div className={`min-h-screen flex flex-col font-outfit pb-20 ${isLight ? 'white-bg text-slate-900' : 'night-bg text-slate-100'}`}>
      <Navbar />

      {/* Hero Banner */}
      <section className={`w-full py-12 px-4 border-b ${isLight ? 'bg-gradient-to-br from-blue-50 via-white to-indigo-50 border-slate-200' : 'bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 border-slate-800'}`}>
        <div className="max-w-5xl mx-auto text-center">
          <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold mb-5 font-mono-tech ${isLight ? 'bg-blue-100 border border-blue-200 text-blue-700' : 'bg-cyan-500/10 border border-cyan-500/30 text-cyan-400'}`}>
            <BookOpen size={13} />
            GOVERNMENT DOCUMENT GUIDE — INDIA
          </div>
          <h1 className={`text-3xl sm:text-5xl font-extrabold tracking-tight mb-4 ${isLight ? 'text-slate-900' : 'text-white'}`}>
            How to Apply for{' '}
            <span className={isLight ? 'text-gradient-cyan-light' : 'text-gradient-cyan'}>
              Any Government Document
            </span>
          </h1>
          <p className={`text-base sm:text-lg max-w-2xl mx-auto mb-8 ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
            Step-by-step guides, official portal links, fees, timelines, and what to do if you lose a document — for all 23 major Indian government documents.
          </p>

          {/* Search Bar */}
          <div className={`max-w-xl mx-auto flex items-center gap-3 px-4 py-3 rounded-2xl border shadow-sm ${isLight ? 'bg-white border-slate-200 focus-within:border-blue-400 focus-within:ring-4 focus-within:ring-blue-50' : 'bg-slate-900 border-slate-700 focus-within:border-cyan-500/60'}`}>
            <Search size={18} className={isLight ? 'text-slate-400' : 'text-slate-500'} />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search documents (e.g. Aadhaar, PAN, passport...)"
              className={`flex-1 bg-transparent text-sm focus:outline-none ${isLight ? 'text-slate-900 placeholder-slate-400' : 'text-slate-100 placeholder-slate-500'}`}
            />
            {query && (
              <button onClick={() => setQuery('')} className="text-xs text-slate-400 hover:text-slate-600 px-2">✕</button>
            )}
          </div>
        </div>
      </section>

      {/* Category Filter Chips */}
      <div className={`sticky top-[65px] z-30 w-full border-b backdrop-blur-xl px-4 py-3 ${isLight ? 'bg-white/90 border-slate-200' : 'bg-slate-950/90 border-slate-800'}`}>
        <div className="max-w-7xl mx-auto flex gap-2 overflow-x-auto scrollbar-none">
          <button
            onClick={() => setActiveCategory('all')}
            className={`flex-shrink-0 px-4 py-1.5 rounded-full text-xs font-bold border transition-all ${
              activeCategory === 'all'
                ? (isLight ? 'bg-blue-600 text-white border-blue-600' : 'bg-cyan-500 text-slate-900 border-cyan-500')
                : (isLight ? 'bg-white text-slate-600 border-slate-200 hover:border-blue-300' : 'bg-slate-900 text-slate-400 border-slate-700 hover:border-slate-500')
            }`}
          >
            All ({documents.length})
          </button>
          {ALL_CATEGORIES.map(([cat, meta]) => {
            const count = documents.filter((d) => d.category === cat).length;
            const isActive = activeCategory === cat;
            const colors = COLOR_MAP[meta.color];
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`flex-shrink-0 flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-bold border transition-all ${
                  isActive
                    ? (isLight ? `${colors.badge} shadow-sm` : 'bg-cyan-500/20 text-cyan-300 border-cyan-500/50')
                    : (isLight ? 'bg-white text-slate-600 border-slate-200 hover:border-slate-300' : 'bg-slate-900 text-slate-400 border-slate-700 hover:border-slate-600')
                }`}
              >
                <span>{meta.emoji}</span> {meta.label} <span className="opacity-60">({count})</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Results / Grouped Cards */}
      <main className="max-w-7xl mx-auto px-4 py-10 w-full">
        {grouped.size === 0 ? (
          <div className={`text-center py-20 ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
            <FileText size={48} className="mx-auto mb-4 opacity-30" />
            <p className="text-lg font-semibold">No documents match your search.</p>
            <button onClick={() => { setQuery(''); setActiveCategory('all'); }} className="mt-4 text-sm text-blue-500 hover:underline">Clear filters</button>
          </div>
        ) : (
          Array.from(grouped.entries()).map(([cat, docs]) => {
            const meta = CATEGORY_META[cat];
            const colors = COLOR_MAP[meta.color];
            return (
              <section key={cat} className="mb-14">
                {/* Category Header */}
                <div className="flex items-center gap-3 mb-6">
                  <span className="text-2xl">{meta.emoji}</span>
                  <div>
                    <h2 className={`text-xl font-extrabold ${isLight ? 'text-slate-900' : 'text-white'}`}>{meta.label}</h2>
                    <p className={`text-xs ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>{docs.length} document{docs.length > 1 ? 's' : ''}</p>
                  </div>
                  <div className={`ml-auto h-px flex-1 ${isLight ? 'bg-slate-200' : 'bg-slate-800'}`} />
                </div>

                {/* Document Cards Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {docs.map((doc) => (
                    <button
                      key={doc.id}
                      onClick={() => navigate(`/documents/${doc.id}`)}
                      className={`text-left p-5 rounded-2xl border transition-all group ${
                        isLight
                          ? `bg-white hover:shadow-lg ${colors.card}`
                          : `bg-slate-900/80 hover:shadow-lg ${NIGHT_CARD}`
                      }`}
                    >
                      {/* Card Top: Icon + Badge */}
                      <div className="flex items-start justify-between mb-4">
                        <div className={`w-11 h-11 rounded-xl flex items-center justify-center text-xl ${isLight ? colors.icon : 'bg-slate-800 text-slate-200'}`}>
                          {doc.emoji}
                        </div>
                        <span className={`text-[10px] font-bold font-mono-tech px-2 py-0.5 rounded-full border ${isLight ? colors.badge : 'bg-cyan-500/10 text-cyan-400 border-cyan-500/30'}`}>
                          {meta.label.toUpperCase()}
                        </span>
                      </div>

                      {/* Card Title */}
                      <h3 className={`font-extrabold text-base mb-1.5 group-hover:text-blue-600 transition-colors ${isLight ? 'text-slate-900' : 'text-white group-hover:text-cyan-300'}`}>
                        {doc.name}
                      </h3>

                      {/* Short description */}
                      <p className={`text-xs leading-relaxed line-clamp-2 mb-4 ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
                        {doc.shortDesc}
                      </p>

                      {/* Card Footer */}
                      <div className={`flex items-center justify-between text-xs pt-3 border-t ${isLight ? 'border-slate-100 text-slate-400' : 'border-slate-800 text-slate-500'}`}>
                        <span>⏱ {doc.processingTime.split('.')[0].substring(0, 30)}</span>
                        <span className={`flex items-center gap-1 font-semibold group-hover:translate-x-1 transition-transform ${isLight ? 'text-blue-600' : 'text-cyan-400'}`}>
                          View Guide <ChevronRight size={14} />
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </section>
            );
          })
        )}
      </main>

      {/* Footer Note */}
      <div className={`w-full text-center text-xs py-6 border-t ${isLight ? 'border-slate-200 text-slate-400' : 'border-slate-800 text-slate-600'}`}>
        📋 Information sourced from official Indian government portals. Always verify at official websites before applying.
      </div>
    </div>
  );
}

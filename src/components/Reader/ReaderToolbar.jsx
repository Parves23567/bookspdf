import React, { useState, useEffect } from 'react';
import { 
  ArrowLeft, Bookmark, Search, List, Sun, Moon, 
  Maximize, Minimize, ZoomIn, ZoomOut, RotateCcw,
  BookOpen, FileText, ChevronLeft, ChevronRight, Sliders, Menu
} from 'lucide-react';

export default function ReaderToolbar({
  book,
  currentPage,
  totalPages,
  onPageChange,
  mode,
  onToggleMode,
  zoomScale,
  onZoomChange,
  themeFilter,
  onThemeFilterChange,
  isBookmarked,
  onToggleBookmark,
  onOpenToc,
  onOpenSearch,
  onOpenBookmarks,
  onBack,
  visible,
  onToggleSidebar
}) {
  const [pageInput, setPageInput] = useState(String(currentPage));

  useEffect(() => {
    setPageInput(String(currentPage));
  }, [currentPage]);

  const handlePageSubmit = (e) => {
    e.preventDefault();
    const p = parseInt(pageInput, 10);
    if (!isNaN(p) && p >= 1 && p <= totalPages) {
      onPageChange(p);
    } else {
      setPageInput(String(currentPage));
    }
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  };

  const isFullscreen = typeof document !== 'undefined' && !!document.fullscreenElement;

  return (
    <>
      {/* ১. শীর্ষ টুলবার */}
      <div 
        className={`fixed top-0 inset-x-0 z-40 bg-white/95 dark:bg-library-darkCard/95 backdrop-blur border-b border-library-border dark:border-library-darkBorder shadow-sm transition-transform duration-300 ${
          visible ? 'translate-y-0' : '-translate-y-full pointer-events-none'
        }`}
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-6 h-14 flex items-center justify-between gap-2">
          
          {/* বাম পাশ: ব্যাক বাটন, মেনু বাটন ও বইয়ের নাম */}
          <div className="flex items-center gap-1 sm:gap-2 min-w-0">
            <button
              onClick={onBack}
              className="p-2 rounded-xl text-library-primary dark:text-library-accent hover:bg-gray-100 dark:hover:bg-library-darkBorder/60 transition"
              title="লাইব্রেরিতে ফিরে যান"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            {onToggleSidebar && (
              <button
                onClick={onToggleSidebar}
                className="p-2 rounded-xl text-library-text dark:text-library-darkText hover:bg-gray-100 dark:hover:bg-library-darkBorder/60 transition"
                title="সকল বই ও সূচিপত্র মেনু"
              >
                <Menu className="w-5 h-5" />
              </button>
            )}
            <div className="min-w-0">
              <h2 className="font-bold text-xs sm:text-sm text-library-text dark:text-library-darkText truncate max-w-[180px] sm:max-w-xs md:max-w-md">
                {book.title}
              </h2>
              <span className="text-[11px] text-library-textMuted dark:text-library-darkTextMuted hidden xs:block">
                {book.author}
              </span>
            </div>
          </div>

          {/* ডান পাশ: রিডিং মোড সুইচ, সার্চ, সূচিপত্র, বুকমার্ক, থিম */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            
            {/* মোড সুইচ: মূল PDF ⇋ রিডিং মোড (উভয় ডিভাইসে অত্যন্ত সুস্পষ্ট ও আকর্ষণীয়) */}
            <div className="flex items-center bg-gray-100 dark:bg-gray-800 p-0.5 rounded-xl border border-library-border dark:border-library-darkBorder shadow-2xs">
              <button
                onClick={() => mode !== 'pdf' && onToggleMode()}
                className={`flex items-center gap-1 px-2 sm:px-2.5 py-1 rounded-lg text-xs font-semibold transition ${
                  mode === 'pdf'
                    ? 'bg-white dark:bg-library-darkCard text-library-primary dark:text-library-accent shadow-xs'
                    : 'text-library-textMuted hover:text-library-text'
                }`}
                title="মূল PDF পৃষ্ঠা দেখুন"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span className="text-[11px] sm:text-xs">PDF</span>
              </button>
              
              <button
                onClick={() => mode !== 'text' && onToggleMode()}
                className={`flex items-center gap-1 px-2 sm:px-2.5 py-1 rounded-lg text-xs font-semibold transition ${
                  mode === 'text'
                    ? 'bg-library-accent text-library-primaryDark shadow-xs'
                    : 'text-library-textMuted hover:text-library-text'
                }`}
                title="টেক্সট রিডিং মোড (ফন্ট ও ব্যাকগ্রাউন্ড নিয়ন্ত্রণ)"
              >
                <FileText className="w-3.5 h-3.5" />
                <span className="text-[11px] sm:text-xs">রিডিং মোড</span>
              </button>
            </div>

            {/* সার্চ */}
            <button
              onClick={onOpenSearch}
              className="p-1.5 sm:p-2 rounded-xl text-library-textMuted hover:text-library-text dark:hover:text-library-darkText hover:bg-gray-100 dark:hover:bg-library-darkBorder transition"
              title="বইয়ের ভেতরে খুঁজুন"
            >
              <Search className="w-4 h-4" />
            </button>

            {/* সূচিপত্র */}
            <button
              onClick={onOpenToc}
              className="p-1.5 sm:p-2 rounded-xl text-library-textMuted hover:text-library-text dark:hover:text-library-darkText hover:bg-gray-100 dark:hover:bg-library-darkBorder transition"
              title="সূচিপত্র খুলুন"
            >
              <List className="w-4 h-4" />
            </button>

            {/* বুকমার্ক টগল */}
            <button
              onClick={onToggleBookmark}
              className={`p-1.5 sm:p-2 rounded-xl transition ${
                isBookmarked 
                  ? 'text-library-accent bg-library-accent/15' 
                  : 'text-library-textMuted hover:text-library-text dark:hover:text-library-darkText hover:bg-gray-100 dark:hover:bg-library-darkBorder'
              }`}
              title={isBookmarked ? 'বুকমার্ক সরানো হয়েছে' : 'এই পৃষ্ঠা বুকমার্ক করুন'}
            >
              <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
            </button>

            {/* পঠন থিম নির্বাচন (৩টি মোড: লাইট, সেপিয়া, নাইট) */}
            <div className="flex items-center gap-0.5 p-0.5 rounded-xl bg-gray-100 dark:bg-gray-800 border border-library-border dark:border-library-darkBorder shadow-2xs">
              <button
                onClick={() => onThemeFilterChange('light')}
                className={`flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-semibold transition ${
                  themeFilter === 'light' 
                    ? 'bg-white text-emerald-800 shadow-xs ring-1 ring-emerald-600/30 font-bold' 
                    : 'text-library-textMuted hover:text-library-text'
                }`}
                title="দিনের আলো (লাইট মোড)"
              >
                <Sun className="w-3.5 h-3.5 text-amber-500" />
                <span className="hidden lg:inline">লাইট</span>
              </button>

              <button
                onClick={() => onThemeFilterChange('sepia')}
                className={`flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-semibold transition ${
                  themeFilter === 'sepia' 
                    ? 'bg-[#f4ecd8] text-[#5c4033] shadow-xs ring-1 ring-amber-600 font-bold' 
                    : 'text-library-textMuted hover:text-library-text'
                }`}
                title="সেপিয়া (চোখ-বান্ধব আই-কেয়ার রিডিং মোড)"
              >
                <BookOpen className="w-3.5 h-3.5 text-amber-700" />
                <span className="hidden lg:inline">সেপিয়া</span>
              </button>

              <button
                onClick={() => onThemeFilterChange('dark')}
                className={`flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-semibold transition ${
                  themeFilter === 'dark' 
                    ? 'bg-gray-900 text-yellow-300 shadow-xs ring-1 ring-yellow-400 font-bold' 
                    : 'text-library-textMuted hover:text-library-text'
                }`}
                title="রাতের আঁধার (নাইট / ডার্ক মোড)"
              >
                <Moon className="w-3.5 h-3.5 text-yellow-400" />
                <span className="hidden lg:inline">নাইট</span>
              </button>
            </div>

            {/* ফুলস্ক্রিন */}
            <button
              onClick={toggleFullscreen}
              className="hidden md:block p-2 rounded-xl text-library-textMuted hover:text-library-text dark:hover:text-library-darkText hover:bg-gray-100 dark:hover:bg-library-darkBorder transition"
              title="ফুলস্ক্রিন মোড"
            >
              {isFullscreen ? <Minimize className="w-4 h-4" /> : <Maximize className="w-4 h-4" />}
            </button>

          </div>

        </div>

        {/* পাতলা টপ রিডিং প্রগ্রেস বার */}
        <div className="w-full h-1 bg-gray-100 dark:bg-library-darkBorder">
          <div 
            className="h-full bg-gradient-to-r from-library-primary to-library-accent transition-all duration-300"
            style={{ width: `${(currentPage / totalPages) * 100}%` }}
          />
        </div>
      </div>

      {/* ২. নিম্ন টুলবার (পেজিনেশন ও জুম) */}
      <div 
        className={`fixed bottom-0 inset-x-0 z-40 bg-white/95 dark:bg-library-darkCard/95 backdrop-blur border-t border-library-border dark:border-library-darkBorder shadow-lg transition-transform duration-300 ${
          visible ? 'translate-y-0' : 'translate-y-full pointer-events-none'
        }`}
      >
        <div className="max-w-4xl mx-auto px-4 h-14 flex items-center justify-between gap-3">
          
          {/* পূর্ববর্তী পেজ বাটন */}
          <button
            onClick={() => currentPage > 1 && onPageChange(currentPage - 1)}
            disabled={currentPage <= 1}
            className="flex items-center gap-1 px-3 py-1.5 rounded-xl font-medium text-xs bg-gray-100 dark:bg-library-darkBorder/60 text-library-text dark:text-library-darkText hover:bg-gray-200 dark:hover:bg-library-darkBorder disabled:opacity-40 disabled:pointer-events-none transition"
          >
            <ChevronLeft className="w-4 h-4" />
            <span className="hidden sm:inline">আগের পৃষ্ঠা</span>
          </button>

          {/* পেজ জাম্প ফর্ম */}
          <form onSubmit={handlePageSubmit} className="flex items-center gap-1.5 text-xs font-medium">
            <span className="text-library-textMuted dark:text-library-darkTextMuted">পৃষ্ঠা</span>
            <input
              type="number"
              min={1}
              max={totalPages}
              value={pageInput}
              onChange={(e) => setPageInput(e.target.value)}
              className="w-14 px-2 py-1 text-center font-bold rounded-lg border border-library-border dark:border-library-darkBorder bg-white dark:bg-library-darkCard text-library-text dark:text-library-darkText focus:outline-none focus:ring-1 focus:ring-library-primary dark:focus:ring-library-accent"
            />
            <span className="text-library-textMuted dark:text-library-darkTextMuted">/ {totalPages}</span>
            <button
              type="submit"
              className="px-2 py-1 rounded-lg bg-library-primary text-white dark:bg-library-accent dark:text-library-primaryDark font-semibold text-[11px] hover:opacity-90"
            >
              যান
            </button>
          </form>

          {/* ফ্রন্ট / জুম বড়-ছোট কন্ট্রোলস (PDF পড়ার সময় লেখা বড়/ছোট করা) */}
          {mode === 'pdf' && (
            <div className="flex items-center gap-0.5 bg-gray-100 dark:bg-gray-800 rounded-xl p-0.5 border border-library-border/60 dark:border-library-darkBorder/60 shadow-2xs">
              <button
                type="button"
                onClick={() => onZoomChange(Math.max(0.6, Number((zoomScale - 0.15).toFixed(2))))}
                className="px-2 py-1 rounded-lg text-xs font-bold text-library-text dark:text-library-darkText hover:bg-white dark:hover:bg-library-darkCard transition active:scale-95"
                title="ফ্রন্ট / পেজ ছোট করুন (A-)"
              >
                A-
              </button>
              <button
                type="button"
                onClick={() => onZoomChange(1.0)}
                className="px-1.5 py-1 text-[11px] font-mono font-bold text-library-textMuted dark:text-library-darkTextMuted hover:text-library-text transition"
                title="স্বাভাবিক ফিট আকার (১০০%)"
              >
                {Math.round(zoomScale * 100)}%
              </button>
              <button
                type="button"
                onClick={() => onZoomChange(Math.min(3.0, Number((zoomScale + 0.15).toFixed(2))))}
                className="px-2 py-1 rounded-lg text-xs font-bold text-library-primary dark:text-library-accent hover:bg-white dark:hover:bg-library-darkCard transition active:scale-95"
                title="ফ্রন্ট / পেজ বড় করুন (A+)"
              >
                A+
              </button>
            </div>
          )}

          {/* পরবর্তী পেজ বাটন */}
          <button
            onClick={() => currentPage < totalPages && onPageChange(currentPage + 1)}
            disabled={currentPage >= totalPages}
            className="flex items-center gap-1 px-3 py-1.5 rounded-xl font-medium text-xs bg-library-primary text-white dark:bg-library-accent dark:text-library-primaryDark hover:opacity-90 disabled:opacity-40 disabled:pointer-events-none transition shadow-sm"
          >
            <span className="hidden sm:inline">পরের পৃষ্ঠা</span>
            <ChevronRight className="w-4 h-4" />
          </button>

        </div>
      </div>
    </>
  );
}

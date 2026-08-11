import React, { useEffect, useState } from 'react';
import { CricketApiService } from '../services/cricketApi';
import { NewsArticle } from '../types/cricket';
import { Link } from 'react-router-dom';
import { Newspaper, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export const NewsPage: React.FC = () => {
  const [news, setNews] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    CricketApiService.getNews().then((res) => {
      setNews(res);
      setLoading(false);
    });
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div className="border-b border-slate-800 pb-6">
        <h1 className="text-3xl font-extrabold text-white tracking-tight flex items-center gap-3">
          <Newspaper className="w-8 h-8 text-emerald-400" /> Latest Cricket News & Editorial Analysis
        </h1>
        <p className="text-slate-400 text-sm mt-1">Match reports, expert commentary, tactical insights, and breaking headlines</p>
      </div>

      {loading ? (
        <div className="py-12 text-center text-slate-400">Loading articles...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {news.map((article) => (
            <motion.div
              key={article.id}
              whileHover={{ y: -4 }}
              className="glass-card rounded-2xl overflow-hidden border border-slate-800 hover:border-emerald-500/40 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="relative h-48 overflow-hidden">
                  <img src={article.imageUrl} alt={article.title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" />
                  <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-emerald-600 text-slate-950 font-bold text-xs uppercase">
                    {article.category}
                  </span>
                </div>
                <div className="p-5 space-y-2">
                  <h3 className="font-bold text-white text-base leading-snug hover:text-emerald-400 transition-colors">
                    {article.title}
                  </h3>
                  <p className="text-xs text-slate-400 line-clamp-3 leading-relaxed">{article.summary}</p>
                </div>
              </div>

              <div className="p-5 pt-0 flex items-center justify-between border-t border-slate-800/80 text-xs text-slate-400">
                <span>{article.author} • {article.publishedAt}</span>
                <Link to={`/news/${article.id}`} className="font-bold text-emerald-400 hover:underline flex items-center gap-1">
                  Read <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

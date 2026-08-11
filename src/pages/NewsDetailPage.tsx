import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { CricketApiService } from '../services/cricketApi';
import { NewsArticle } from '../types/cricket';
import { ArrowLeft, Clock, User, Tag } from 'lucide-react';

export const NewsDetailPage: React.FC = () => {
  const { newsId } = useParams<{ newsId: string }>();
  const [article, setArticle] = useState<NewsArticle | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (newsId) {
      CricketApiService.getNewsById(newsId).then((res) => {
        setArticle(res);
        setLoading(false);
      });
    }
  }, [newsId]);

  if (loading) {
    return <div className="max-w-4xl mx-auto px-4 py-12 text-center text-slate-400">Loading article content...</div>;
  }

  if (!article) {
    return <div className="max-w-4xl mx-auto px-4 py-12 text-center text-white">Article not found.</div>;
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <Link to="/news" className="inline-flex items-center gap-2 text-xs font-bold text-emerald-400 hover:underline">
        <ArrowLeft className="w-4 h-4" /> Back to News Feed
      </Link>

      <div className="space-y-4">
        <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-extrabold text-xs uppercase">
          {article.category}
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">{article.title}</h1>

        <div className="flex items-center gap-4 text-xs text-slate-400 border-b border-slate-800 pb-4">
          <span className="flex items-center gap-1.5"><User className="w-3.5 h-3.5 text-emerald-400" /> {article.author}</span>
          <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5 text-slate-500" /> {article.publishedAt}</span>
        </div>
      </div>

      <div className="rounded-2xl overflow-hidden h-80 sm:h-96">
        <img src={article.imageUrl} alt={article.title} className="w-full h-full object-cover" />
      </div>

      <div className="prose prose-invert max-w-none text-slate-200 text-base leading-relaxed space-y-4 font-sans whitespace-pre-line">
        {article.content}
      </div>

      {article.tags && article.tags.length > 0 && (
        <div className="pt-6 border-t border-slate-800 flex items-center gap-2 flex-wrap">
          <Tag className="w-4 h-4 text-emerald-400" />
          {article.tags.map((tag) => (
            <span key={tag} className="px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300 text-xs font-semibold">
              #{tag}
            </span>
          ))}
        </div>
      )}
    </div>
  );
};

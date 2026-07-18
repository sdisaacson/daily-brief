import { ExternalLink, MessageSquare, ArrowUpRight, Clock, Tag } from 'lucide-react';

function NewsCard({ article, index, category }) {
  const isTech = category === 'tech';

  return (
    <a
      href={article.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group block glass-panel rounded-xl p-4 card-hover animate-fade-in-up"
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2">
            <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
              isTech 
                ? 'bg-[var(--color-primary)]/10 text-[var(--color-primary)]' 
                : 'bg-[var(--color-secondary)]/10 text-[var(--color-secondary)]'
            }`}>
              {isTech ? 'Tech' : 'Politics'}
            </span>
            <span className="text-[10px] text-[var(--color-text)]/40 flex items-center gap-1">
              <Clock size={10} />
              {article.time}
            </span>
          </div>

          <h3 className="text-sm font-semibold text-[var(--color-text)] leading-snug group-hover:text-[var(--color-primary)] transition-colors line-clamp-2">
            {article.title}
          </h3>

          <div className="flex items-center gap-3 mt-2">
            <span className="text-xs text-[var(--color-text)]/50 font-medium">
              {article.source}
            </span>
            {isTech && article.score && (
              <span className="text-xs text-[var(--color-accent)] font-medium flex items-center gap-1">
                <ArrowUpRight size={12} />
                {article.score} pts
              </span>
            )}
          </div>
        </div>

        <ExternalLink 
          size={16} 
          className="text-[var(--color-text)]/20 group-hover:text-[var(--color-primary)] transition-colors shrink-0 mt-1" 
        />
      </div>
    </a>
  );
}

export default function NewsSection({ title, articles, category, icon: Icon, loading }) {
  if (loading) {
    return (
      <div className="glass-panel rounded-2xl p-6">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-8 h-8 bg-[var(--color-secondary)]/10 rounded-lg animate-pulse" />
          <div className="h-6 bg-[var(--color-secondary)]/10 rounded-lg w-32 animate-pulse" />
        </div>
        <div className="space-y-3">
          {[1,2,3,4,5].map(i => (
            <div key={i} className="h-20 bg-[var(--color-secondary)]/10 rounded-xl animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="glass-panel rounded-2xl p-6 animate-fade-in-up stagger-2">
      <div className="flex items-center gap-2 mb-4">
        <div className="p-2 rounded-lg bg-gradient-to-br from-[var(--color-primary)]/10 to-[var(--color-accent)]/10">
          <Icon size={20} className="text-[var(--color-primary)]" />
        </div>
        <h2 className="text-lg font-bold text-[var(--color-text)]">{title}</h2>
        <span className="ml-auto text-xs text-[var(--color-text)]/40 font-medium">
          {articles.length} stories
        </span>
      </div>

      <div className="space-y-3">
        {articles.length > 0 ? (
          articles.map((article, i) => (
            <NewsCard 
              key={article.id || i} 
              article={article} 
              index={i} 
              category={category} 
            />
          ))
        ) : (
          <div className="text-center py-8 text-[var(--color-text)]/40">
            <p className="text-sm">No stories available right now</p>
            <p className="text-xs mt-1">Check back soon or verify API keys</p>
          </div>
        )}
      </div>
    </div>
  );
}

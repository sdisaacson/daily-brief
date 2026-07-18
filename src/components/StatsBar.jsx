import { TrendingUp, Users, Globe, Zap } from 'lucide-react';

export default function StatsBar({ techNews, politicalNews }) {
  const stats = [
    { 
      label: 'Tech Stories', 
      value: techNews.length, 
      icon: Zap,
      color: 'var(--color-primary)'
    },
    { 
      label: 'Political Stories', 
      value: politicalNews.length, 
      icon: Globe,
      color: 'var(--color-secondary)'
    },
    { 
      label: 'Total Sources', 
      value: new Set([...techNews, ...politicalNews].map(n => n.source)).size || 0, 
      icon: Users,
      color: 'var(--color-accent)'
    },
    { 
      label: 'Avg Score', 
      value: techNews.length > 0 
        ? Math.round(techNews.reduce((a, b) => a + (b.score || 0), 0) / techNews.length) 
        : 0, 
      icon: TrendingUp,
      color: 'var(--color-primary)'
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
      {stats.map((stat, i) => (
        <div 
          key={i}
          className="glass-panel rounded-xl p-4 card-hover animate-fade-in-up"
          style={{ animationDelay: `${i * 0.1}s` }}
        >
          <div className="flex items-center gap-2 mb-2">
            <stat.icon size={16} style={{ color: stat.color }} />
            <span className="text-xs text-[var(--color-text)]/50 font-medium uppercase tracking-wider">
              {stat.label}
            </span>
          </div>
          <p className="text-2xl font-bold text-[var(--color-text)]">{stat.value}</p>
        </div>
      ))}
    </div>
  );
}

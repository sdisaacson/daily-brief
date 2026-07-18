import { useSeason } from '../hooks/useSeason';
import { Sun, Cloud, Newspaper, Calendar } from 'lucide-react';

export default function Header() {
  const { season, colors } = useSeason();

  const today = new Date();
  const dateStr = today.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const seasonEmojis = {
    spring: '🌸',
    summer: '☀️',
    autumn: '🍂',
    winter: '❄️',
  };

  return (
    <header className="w-full border-b border-[var(--color-border)] bg-[var(--color-card)]/80 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div 
              className="w-10 h-10 rounded-xl flex items-center justify-center text-xl font-bold text-white shadow-lg"
              style={{ background: `linear-gradient(135deg, ${colors.primary}, ${colors.secondary})` }}
            >
              <Newspaper size={20} />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-gradient">
                Daily Brief
              </h1>
              <p className="text-xs text-[var(--color-text)]/60 font-medium tracking-wide uppercase">
                Your morning intelligence
              </p>
            </div>
          </div>

          <div className="hidden sm:flex items-center gap-4 text-sm text-[var(--color-text)]/70">
            <div className="flex items-center gap-1.5">
              <Calendar size={16} className="text-[var(--color-primary)]" />
              <span className="font-medium">{dateStr}</span>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--color-accent)]/20">
              <span className="text-lg">{seasonEmojis[season]}</span>
              <span className="font-semibold capitalize text-[var(--color-secondary)]">
                {season}
              </span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

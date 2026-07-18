import { Heart, Github, RefreshCw } from 'lucide-react';

export default function Footer() {
  const now = new Date();

  return (
    <footer className="w-full border-t border-[var(--color-border)] bg-[var(--color-card)]/50 mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-sm text-[var(--color-text)]/50">
            <span>Built with</span>
            <Heart size={14} className="text-[var(--color-primary)] fill-current" />
            <span>for Salem, NH</span>
          </div>

          <div className="flex items-center gap-4 text-sm text-[var(--color-text)]/50">
            <span className="flex items-center gap-1.5">
              <RefreshCw size={14} />
              Auto-refreshes daily at 6:05 AM EST
            </span>
            <span>·</span>
            <span>{now.getFullYear()} Daily Brief</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

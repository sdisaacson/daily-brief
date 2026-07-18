import { useSeason } from './hooks/useSeason';
import { useNews } from './hooks/useNews';
import Header from './components/Header';
import WeatherCard from './components/WeatherCard';
import NewsSection from './components/NewsSection';
import StatsBar from './components/StatsBar';
import Footer from './components/Footer';
import { Cpu, Landmark, AlertCircle } from 'lucide-react';

export default function App() {
  useSeason(); // Initialize seasonal CSS variables
  const { techNews, politicalNews, loading, error } = useNews();

  return (
    <div className="min-h-screen bg-[var(--color-background)]">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero / Intro */}
        <div className="mb-8 animate-fade-in-up">
          <h2 className="text-3xl sm:text-4xl font-bold text-[var(--color-text)] mb-2">
            Good {getTimeOfDay()}
          </h2>
          <p className="text-[var(--color-text)]/60 text-lg max-w-2xl">
            Here's everything you need to know to start your day — tech headlines, 
            political updates, and local weather for Salem, New Hampshire.
          </p>
        </div>

        {/* Error Banner */}
        {error && (
          <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-100 flex items-center gap-3 animate-fade-in-up">
            <AlertCircle size={20} className="text-red-500 shrink-0" />
            <div>
              <p className="text-sm font-semibold text-red-700">Connection Issue</p>
              <p className="text-xs text-red-600/80">{error} — showing cached/fallback data where available.</p>
            </div>
          </div>
        )}

        {/* Stats Overview */}
        <StatsBar techNews={techNews} politicalNews={politicalNews} />

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Weather - spans full width on mobile, 1 column on desktop */}
          <div className="lg:col-span-1">
            <WeatherCard />
          </div>

          {/* News - spans 2 columns on desktop */}
          <div className="lg:col-span-2 space-y-6">
            <NewsSection
              title="Tech & Startups"
              articles={techNews}
              category="tech"
              icon={Cpu}
              loading={loading}
            />

            <NewsSection
              title="Politics & Policy"
              articles={politicalNews}
              category="politics"
              icon={Landmark}
              loading={loading}
            />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

function getTimeOfDay() {
  const hour = new Date().getHours();
  if (hour < 12) return 'Morning';
  if (hour < 17) return 'Afternoon';
  return 'Evening';
}

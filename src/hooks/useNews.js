import { useState, useEffect } from 'react';

const HACKER_NEWS_API = 'https://hacker-news.firebaseio.com/v0';

async function fetchHackerNews() {
  try {
    const topIdsRes = await fetch(`${HACKER_NEWS_API}/topstories.json`);
    const topIds = await topIdsRes.json();
    const top5 = topIds.slice(0, 8);

    const stories = await Promise.all(
      top5.map(async (id) => {
        const res = await fetch(`${HACKER_NEWS_API}/item/${id}.json`);
        return res.json();
      })
    );

    return stories
      .filter(s => s && s.title)
      .map(s => ({
        id: s.id,
        title: s.title,
        url: s.url || `https://news.ycombinator.com/item?id=${s.id}`,
        source: 'Hacker News',
        score: s.score,
        time: new Date(s.time * 1000).toLocaleDateString(),
        category: 'tech',
      }));
  } catch (err) {
    console.error('HackerNews fetch failed:', err);
    return [];
  }
}

async function fetchNewsAPI() {
  const API_KEY = import.meta.env.VITE_NEWS_API_KEY;
  if (!API_KEY) return [];

  try {
    const res = await fetch(
      `https://newsapi.org/v2/top-headlines?country=us&category=politics&pageSize=6&apiKey=${API_KEY}`
    );
    const data = await res.json();

    if (data.status !== 'ok') return [];

    return data.articles.map((a, i) => ({
      id: `pol-${i}`,
      title: a.title,
      url: a.url,
      source: a.source?.name || 'News Source',
      time: new Date(a.publishedAt).toLocaleDateString(),
      category: 'politics',
      image: a.urlToImage,
    }));
  } catch (err) {
    console.error('NewsAPI fetch failed:', err);
    return [];
  }
}

export function useNews() {
  const [techNews, setTechNews] = useState([]);
  const [politicalNews, setPoliticalNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function loadNews() {
      setLoading(true);
      try {
        const [tech, pol] = await Promise.all([
          fetchHackerNews(),
          fetchNewsAPI(),
        ]);

        if (!cancelled) {
          setTechNews(tech);
          setPoliticalNews(pol);
        }
      } catch (err) {
        if (!cancelled) setError(err.message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadNews();
    return () => { cancelled = true; };
  }, []);

  return { techNews, politicalNews, loading, error };
}

import { writeFileSync, readFileSync, existsSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

function loadEnvFiles() {
  for (const file of ['.env', '.env.local']) {
    const path = join(__dirname, '..', file);
    if (!existsSync(path)) continue;
    const content = readFileSync(path, 'utf-8');
    for (const line of content.split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) continue;
      const eqIndex = trimmed.indexOf('=');
      if (eqIndex === -1) continue;
      const key = trimmed.slice(0, eqIndex).trim();
      const value = trimmed.slice(eqIndex + 1).trim();
      if (key && process.env[key] === undefined) {
        process.env[key] = value;
      }
    }
  }
}

loadEnvFiles();

const API_KEY = process.env.VITE_NEWS_API_KEY;

if (!API_KEY) {
  console.error('Error: VITE_NEWS_API_KEY is not set.');
  console.error('Set it in your environment or in Vercel project settings.');
  process.exit(1);
}

async function fetchPoliticalNews() {
  try {
    const res = await fetch(
      `https://newsapi.org/v2/top-headlines?country=us&category=politics&pageSize=6&apiKey=${API_KEY}`
    );
    const data = await res.json();

    if (data.status !== 'ok') {
      throw new Error(data.message || 'NewsAPI request failed');
    }

    const articles = data.articles.map((a, i) => ({
      id: `pol-${i}`,
      title: a.title,
      url: a.url,
      source: a.source?.name || 'News Source',
      time: new Date(a.publishedAt).toLocaleDateString(),
      category: 'politics',
      image: a.urlToImage,
    }));

    const outputPath = join(__dirname, '..', 'public', 'political-news.json');
    writeFileSync(outputPath, JSON.stringify(articles, null, 2));
    console.log(`Fetched ${articles.length} political articles to public/political-news.json`);
  } catch (err) {
    console.error('Failed to fetch political news:', err.message);
    process.exit(1);
  }
}

fetchPoliticalNews();

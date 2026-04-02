import Hero from "./components/Hero";
import NewsGrid from "./components/NewsGrid";
import Header from "./components/Header";
import { articles } from "./data/articles";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Header />
      <Hero />
      <NewsGrid articles={articles} />
      <footer className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-gray-500 dark:text-gray-400">
            © 2026 AI Pulse. Curated AI news and insights.
          </p>
        </div>
      </footer>
    </main>
  );
}
import { ArrowRight, Sparkles } from "lucide-react";

export default function Hero() {
  return (
    <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm mb-6">
            <Sparkles className="h-4 w-4 mr-2" />
            <span className="text-sm font-medium">Daily AI Intelligence</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Stay Ahead of the<br />
            <span className="text-primary-200">AI Revolution</span>
          </h1>
          <p className="text-xl text-primary-100 max-w-2xl mx-auto mb-8">
            Curated news, tools, and trends from the world of artificial intelligence. 
            Updated daily with the stories that matter.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-lg text-primary-700 bg-white hover:bg-gray-100">
              Browse Latest
              <ArrowRight className="ml-2 h-5 w-5" />
            </button>
            <button className="inline-flex items-center justify-center px-6 py-3 border-2 border-white text-base font-medium rounded-lg text-white hover:bg-white/10">
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
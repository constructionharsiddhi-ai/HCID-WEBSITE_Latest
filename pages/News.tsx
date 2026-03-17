
import React from 'react';
import { articles } from '../data/mockData';
import ArticleCard from '../components/ArticleCard';
import { newsHeroUrl } from '../assets/images';

const News: React.FC = () => {
  return (
    <div>
        {/* Hero Section */}
        <div className="relative bg-cover bg-center h-80" style={{ backgroundImage: `url('${newsHeroUrl}')` }}>
            <div className="absolute inset-0 bg-black bg-opacity-60 flex items-center justify-center">
                <h1 className="text-4xl md:text-5xl font-extrabold text-white">News & Insights</h1>
            </div>
        </div>

        {/* Articles Grid */}
        <section className="py-16 sm:py-24">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-400">
                        Stay updated with the latest news, trends, and insights from Harsiddhi Construction and the industry.
                    </p>
                </div>
                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {articles.map((article) => (
                        <ArticleCard key={article.id} article={article} />
                    ))}
                </div>
            </div>
        </section>
    </div>
  );
};

export default News;

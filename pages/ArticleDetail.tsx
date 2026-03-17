
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { articles } from '../data/mockData';
import NotFound from './NotFound';

const ArticleDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const article = articles.find(a => a.id === Number(id));

  if (!article) {
    return <NotFound />;
  }

  return (
    <div className="text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <h1 className="text-4xl md:text-5xl font-extrabold text-brand-gold mb-4">{article.title}</h1>
            <p className="text-gray-400">
              Posted on {article.date} by {article.author}
            </p>
          </div>
          <img src={article.imageUrl} alt={article.title} className="w-full h-96 object-cover rounded-lg shadow-lg mb-8"/>
          <div className="prose prose-invert lg:prose-xl max-w-none text-gray-300">
            <p>{article.content}</p>
          </div>
          <div className="mt-12 text-center">
             <Link to="/news" className="text-brand-gold font-semibold hover:text-yellow-300 transition-colors">
              &larr; Back to News
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ArticleDetail;
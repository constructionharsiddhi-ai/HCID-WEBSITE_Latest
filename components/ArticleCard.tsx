
import React from 'react';
import { Link } from 'react-router-dom';
import { Article } from '../types';

interface ArticleCardProps {
  article: Article;
}

const ArticleCard: React.FC<ArticleCardProps> = ({ article }) => {
  return (
    <Link to={`/news/${article.id}`} className="block group bg-gray-900 rounded-lg overflow-hidden shadow-lg hover:shadow-brand-gold/20 transition-all duration-300 transform hover:-translate-y-1">
      <div className="relative">
        <img src={article.imageUrl} alt={article.title} className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-300" />
        <div className="absolute inset-0 bg-black bg-opacity-40 group-hover:bg-opacity-20 transition-all duration-300"></div>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-white mt-2 mb-2 group-hover:text-brand-gold transition-colors duration-300">{article.title}</h3>
        <p className="text-xs text-gray-500">{article.date} by {article.author}</p>
        <p className="text-gray-400 text-sm mt-3">{article.excerpt}</p>
      </div>
    </Link>
  );
};

export default ArticleCard;

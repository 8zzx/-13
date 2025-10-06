import React from 'react';
import { Article } from '../types';

interface ArticleCardProps {
  article: Article;
  language: 'ar' | 'en';
  onSelect: (article: Article) => void;
}

const ArticleCard: React.FC<ArticleCardProps> = ({ article, language, onSelect }) => {
  const arrowAnimationClass = language === 'ar' ? 'group-hover:-translate-x-1' : 'group-hover:translate-x-1';

  return (
    <div
      onClick={() => onSelect(article)}
      className="bg-white dark:bg-gray-800 rounded-xl shadow-lg dark:shadow-2xl dark:shadow-gray-950/50 overflow-hidden transform hover:-translate-y-2 transition-transform duration-300 cursor-pointer flex flex-col group"
      role="button"
      tabIndex={0}
      aria-label={`View details for article: ${language === 'ar' ? article.arabicTitle : article.title}`}
    >
      <div className="overflow-hidden relative">
        <img src={article.imageUrl} alt={language === 'ar' ? article.arabicTitle : article.title} className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300" />
      </div>
      <div className="p-6 flex flex-col flex-grow">
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">
            {language === 'ar' ? article.arabicSource : article.source} &bull; {language === 'ar' ? article.arabicDate : article.date}
        </p>
        <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-4 flex-grow">
          {language === 'ar' ? article.arabicTitle : article.title}
        </h3>
        <div className={language === 'ar' ? 'mt-auto text-right' : 'mt-auto text-left'}>
            <span className="text-teal-600 dark:text-teal-400 font-semibold group-hover:text-teal-700 dark:group-hover:text-teal-300 transition-colors">
                {language === 'ar' ? 'اقرأ المقال' : 'Read Article'}
                <i className={`fa-solid ${language === 'ar' ? 'fa-arrow-left mr-1' : 'fa-arrow-right ml-1'} transition-transform ${arrowAnimationClass}`}></i>
            </span>
        </div>
      </div>
    </div>
  );
};

export default ArticleCard;
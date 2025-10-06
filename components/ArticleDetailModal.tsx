import React from 'react';
import { Article } from '../types';

interface ArticleDetailModalProps {
  article: Article;
  onClose: () => void;
  language: 'ar' | 'en';
}

const ArticleDetailModal: React.FC<ArticleDetailModalProps> = ({ article, onClose, language }) => {
  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-60 dark:bg-opacity-80 z-50 flex justify-center items-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto relative animate-fade-in-up text-gray-800 dark:text-gray-200"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 ltr:right-4 rtl:left-4 text-gray-500 hover:text-gray-800 dark:text-gray-400 dark:hover:text-white transition-colors z-10 w-10 h-10 bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 rounded-full flex items-center justify-center"
          aria-label="Close"
        >
          <i className="fa-solid fa-times text-xl"></i>
        </button>

        <div className="p-0">
          <img src={article.imageUrl} alt={language === 'ar' ? article.arabicTitle : article.title} className="w-full h-64 object-cover rounded-t-lg" />

          <div className="p-6 md:p-8">
              <p className="text-md text-gray-500 dark:text-gray-400 mb-2">
                  {language === 'ar' ? article.arabicSource : article.source} &bull; {language === 'ar' ? article.arabicDate : article.date}
              </p>
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white mb-6">{language === 'ar' ? article.arabicTitle : article.title}</h2>

              <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
                  {language === 'ar' ? 'لقراءة المقال الكامل على الموقع الأصلي، يرجى الضغط على الزر أدناه.' : 'To read the full article on the original site, please click the button below.'}
              </p>

              <a
                href={article.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-teal-600 text-white font-bold rounded-lg shadow-md hover:bg-teal-700 transition-all duration-300 transform hover:-translate-y-1 w-full text-center"
              >
                <span>{language === 'ar' ? `الانتقال إلى ${article.arabicSource}` : `Go to ${article.source}`}</span>
                <i className={`fa-solid ${language === 'ar' ? 'fa-arrow-left' : 'fa-arrow-right'}`}></i>
              </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ArticleDetailModal;

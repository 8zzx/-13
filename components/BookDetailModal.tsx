import React from 'react';
import { Book } from '../types';

interface BookDetailModalProps {
  book: Book;
  onClose: () => void;
  language: 'ar' | 'en';
}

const DetailSection: React.FC<{ title: string; children: React.ReactNode, icon: string }> = ({ title, children, icon }) => (
    <div className="mb-6">
        <h3 className="text-xl font-bold text-teal-700 dark:text-teal-400 mb-3 flex items-center gap-3">
            <i className={`fa-solid ${icon}`}></i>
            <span>{title}</span>
        </h3>
        <div className="prose prose-lg max-w-none text-gray-700 dark:text-gray-300 leading-relaxed">{children}</div>
    </div>
);


const BookDetailModal: React.FC<BookDetailModalProps> = ({ book, onClose, language }) => {
  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-60 dark:bg-opacity-80 z-50 flex justify-center items-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto relative animate-fade-in-up text-gray-800 dark:text-gray-200"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 ltr:right-4 rtl:left-4 text-gray-500 hover:text-gray-800 dark:text-gray-400 dark:hover:text-white transition-colors z-10 w-10 h-10 bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 rounded-full flex items-center justify-center"
          aria-label="Close"
        >
          <i className="fa-solid fa-times text-xl"></i>
        </button>

        <div className="p-6 md:p-8">
            <div className="flex flex-col sm:flex-row gap-8 mb-8">
                <div className="sm:w-1/3 flex-shrink-0">
                    <img src={book.imageUrl} alt={language === 'ar' ? book.arabicTitle : book.title} className="w-full h-auto object-contain rounded-lg shadow-md" />
                </div>
                <div className="sm:w-2/3">
                    <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 dark:text-white mb-4">{language === 'ar' ? book.arabicTitle : book.title}</h2>
                    <div className="space-y-3 text-lg">
                        <p className="text-gray-600 dark:text-gray-300">
                            <span className="font-bold text-gray-800 dark:text-gray-100">{language === 'ar' ? 'المؤلف' : 'Author'}:</span> {language === 'ar' ? book.arabicAuthor : book.author}
                        </p>
                        <p className="text-gray-600 dark:text-gray-300">
                            <span className="font-bold text-gray-800 dark:text-gray-100">{language === 'ar' ? 'سنة النشر' : 'Publication Year'}:</span> {language === 'ar' ? book.arabicPublicationYear : book.publicationYear}
                        </p>
                    </div>
                </div>
            </div>

            <div className="space-y-8">
                <DetailSection title={language === 'ar' ? "الوصف" : "Description"} icon="fa-book-open">
                    <p>{language === 'ar' ? book.arabicDescription : book.description}</p>
                </DetailSection>

                <DetailSection title={language === 'ar' ? "جدول المحتويات" : "Table of Contents"} icon="fa-list-ol">
                    <ul className="list-decimal ltr:pl-5 rtl:pr-5 space-y-2">
                        {(language === 'ar' ? book.arabicTableOfContents : book.tableOfContents).map((item, index) => (
                            <li key={index}>{item}</li>
                        ))}
                    </ul>
                </DetailSection>
            </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetailModal;
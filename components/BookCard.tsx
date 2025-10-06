import React from 'react';
import { Book } from '../types';

interface BookCardProps {
  book: Book;
  language: 'ar' | 'en';
  onSelect: (book: Book) => void;
}

const BookCard: React.FC<BookCardProps> = ({ book, language, onSelect }) => {
  return (
    <div
      onClick={() => onSelect(book)}
      className="bg-white dark:bg-gray-800 rounded-xl shadow-lg dark:shadow-2xl dark:shadow-gray-950/50 overflow-hidden transform hover:-translate-y-2 transition-transform duration-300 flex flex-col group cursor-pointer"
      role="button"
      tabIndex={0}
      aria-label={`View details for book: ${language === 'ar' ? book.arabicTitle : book.title}`}
    >
      <div className="overflow-hidden relative h-64 flex justify-center items-center bg-gray-100 dark:bg-gray-700 p-4">
        <img src={book.imageUrl} alt={language === 'ar' ? book.arabicTitle : book.title} className="max-h-full w-auto object-contain" />
      </div>
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-2 flex-grow">
          {language === 'ar' ? book.arabicTitle : book.title}
        </h3>
        <p className="text-sm text-gray-500 dark:text-gray-400">
            {language === 'ar' ? 'المؤلف' : 'By'}: {language === 'ar' ? book.arabicAuthor : book.author}
        </p>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            {language === 'ar' ? 'سنة النشر' : 'Published'}: {language === 'ar' ? book.arabicPublicationYear : book.publicationYear}
        </p>
      </div>
    </div>
  );
};

export default BookCard;

import React, { useState, useEffect } from 'react';
import { MedicalDevice, Article, Book } from './types';
import { DEVICE_LIST } from './constants';
import { ARTICLE_LIST } from './articles';
import { BOOK_LIST } from './books';
import Header from './components/Header';
import DeviceCard from './components/DeviceCard';
import DeviceDetailModal from './components/DeviceDetailModal';
import SearchBar from './components/SearchBar';
import Chatbot from './components/Chatbot';
import ArticleCard from './components/ArticleCard';
import ArticleDetailModal from './components/ArticleDetailModal';
import BookCard from './components/BookCard';
import BookDetailModal from './components/BookDetailModal';

// --- Section-specific Components ---
interface ContentSwitcherProps {
  contentCategories: string[];
  activeCategory: string;
  onSelectCategory: (category: string) => void;
}

const ContentSwitcher: React.FC<ContentSwitcherProps> = ({ contentCategories, activeCategory, onSelectCategory }) => {
  return (
    <div className="mb-10 flex items-center justify-center flex-wrap gap-3 md:gap-4 border-b border-gray-200 dark:border-gray-700 pb-4">
      {contentCategories.map((category) => (
        <button
          key={category}
          onClick={() => onSelectCategory(category)}
          className={`px-5 py-2.5 text-md font-bold rounded-lg transition-all duration-300 transform focus:outline-none ${
            activeCategory === category
              ? 'bg-teal-600 text-white shadow-lg scale-105'
              : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 hover:-translate-y-1'
          }`}
        >
          {category}
        </button>
      ))}
    </div>
  );
};

interface PlaceholderContentProps {
  title: string;
  message: string;
  icon: string;
}

const PlaceholderContent: React.FC<PlaceholderContentProps> = ({ title, message, icon }) => (
  <div className="text-center py-16 animate-fade-in-up">
    <div className="inline-block bg-teal-100 dark:bg-teal-900/50 text-teal-600 dark:text-teal-400 p-8 rounded-full text-6xl mb-6">
        <i className={`fa-solid ${icon}`}></i>
    </div>
    <h3 className="text-3xl font-bold text-gray-800 dark:text-gray-100">
        {title}
    </h3>
    <p className="text-xl text-gray-500 dark:text-gray-400 mt-4 max-w-2xl mx-auto">
        {message}
    </p>
  </div>
);


const SkeletonCard: React.FC = () => (
  <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg dark:shadow-2xl dark:shadow-gray-950/50 overflow-hidden animate-pulse">
    <div className="w-full h-48 bg-gray-200 dark:bg-gray-700"></div>
    <div className="p-6">
      <div className="h-6 rounded bg-gray-200 dark:bg-gray-700 mb-3 w-3/4"></div>
      <div className="h-4 rounded bg-gray-200 dark:bg-gray-700 mb-2 w-full"></div>
      <div className="h-4 rounded bg-gray-200 dark:bg-gray-700 w-5/6"></div>
      <div className="mt-4 h-5 w-24 bg-gray-200 dark:bg-gray-700 rounded"></div>
    </div>
  </div>
);

interface CategoryFilterProps {
  categories: string[];
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
}

const CategoryFilter: React.FC<CategoryFilterProps> = ({ categories, selectedCategory, onSelectCategory }) => {
  return (
    <div className="mb-8 flex items-center justify-center flex-wrap gap-2">
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => onSelectCategory(category)}
          className={`px-4 py-2 text-sm font-semibold rounded-full transition-all duration-200 ${
            selectedCategory === category
              ? 'bg-teal-600 text-white shadow-md'
              : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-teal-50 dark:hover:bg-gray-700'
          }`}
        >
          {category}
        </button>
      ))}
    </div>
  );
};


const App: React.FC = () => {
  const [devices, setDevices] = useState<MedicalDevice[]>([]);
  const [filteredDevices, setFilteredDevices] = useState<MedicalDevice[]>([]);
  const [selectedDevice, setSelectedDevice] = useState<MedicalDevice | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isDarkMode, setIsDarkMode] = useState(() => localStorage.getItem('theme') === 'dark');
  const [language, setLanguage] = useState<'ar' | 'en'>(() => (localStorage.getItem('language') as 'ar' | 'en') || 'ar');
  
  const allCategoryKey = language === 'ar' ? 'الكل' : 'All';
  const [selectedCategory, setSelectedCategory] = useState(allCategoryKey);
  
  const contentCategories = {
    ar: ['الأجهزة الطبية', 'كتب علمية', 'مقالات عالمية', 'مؤتمرات ومعارض', 'بيت الطلاب'],
    en: ['Medical Devices', 'Scientific Books', 'Global Articles', 'Conferences & Exhibitions', "Student's Hub"]
  };

  const [activeContentCategory, setActiveContentCategory] = useState<string>(contentCategories[language][0]);

  const placeholderData = {
    ar: {
        'مؤتمرات ومعارض': { title: 'مؤتمرات ومعارض', message: 'قريباً: تابع أهم المؤتمرات والمعارض الدولية في عالم التكنولوجيا الطبية.', icon: 'fa-calendar-days' },
        'بيت الطلاب': { title: 'بيت الطلاب', message: 'قريباً: مساحة مخصصة للطلاب لمشاركة المشاريع والنصائح والموارد والتواصل مع الزملاء.', icon: 'fa-user-graduate' }
    },
    en: {
        'Conferences & Exhibitions': { title: 'Conferences & Exhibitions', message: 'Coming Soon: Follow the most important international conferences and exhibitions in the world of medical technology.', icon: 'fa-calendar-days' },
        "Student's Hub": { title: "Student's Hub", message: 'Coming Soon: A dedicated space for students to share projects, tips, resources, and connect with peers.', icon: 'fa-user-graduate' }
    }
  };
  
   const mainTitles = {
    ar: {
        'الأجهزة الطبية': { title: 'موسوعة الأجهزة الطبية', subtitle: 'دليلك الشامل لفهم عمل الأعطال الشائعة وحلولها' },
        'كتب علمية': { title: 'مكتبة العلوم الطبية', subtitle: 'استكشف مجموعة منتقاة من الكتب والمراجع الأساسية' },
        'مقالات عالمية': { title: 'أحدث الأبحاث والمقالات', subtitle: 'ابق على اطلاع بآخر التطورات في الهندسة الطبية' },
        'مؤتمرات ومعارض': { title: 'الأحداث والفعاليات الطبية', subtitle: 'دليلك لأهم المؤتمرات والمعارض حول العالم' },
        'بيت الطلاب': { title: 'بيت الطلاب', subtitle: 'مساحتك لمشاركة المعرفة والتواصل مع زملائك' }
    },
    en: {
        'Medical Devices': { title: 'Medical Devices Encyclopedia', subtitle: 'Your comprehensive guide to understanding operation, common faults, and solutions' },
        'Scientific Books': { title: 'Medical Science Library', subtitle: 'Explore a curated collection of essential books and references' },
        'Global Articles': { title: 'Latest Research & Articles', subtitle: 'Stay updated with the latest advancements in medical engineering' },
        'Conferences & Exhibitions': { title: 'Medical Events & Activities', subtitle: 'Your guide to the most important conferences and exhibitions worldwide' },
        "Student's Hub": { title: "Student's Hub", subtitle: 'Your space to share knowledge and connect with peers' }
    }
  };

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  useEffect(() => {
    if (language === 'ar') {
      document.documentElement.lang = 'ar';
      document.documentElement.dir = 'rtl';
      localStorage.setItem('language', 'ar');
    } else {
      document.documentElement.lang = 'en';
      document.documentElement.dir = 'ltr';
      localStorage.setItem('language', 'en');
    }
    
    setSelectedCategory(language === 'ar' ? 'الكل' : 'All');
    
    const categoryMap = {
      'الأجهزة الطبية': 'Medical Devices',
      'كتب علمية': 'Scientific Books',
      'مقالات عالمية': 'Global Articles',
      'مؤتمرات ومعارض': 'Conferences & Exhibitions',
      'بيت الطلاب': "Student's Hub"
    };
    
    setActiveContentCategory(prevCategory => {
      if (language === 'en') {
        return categoryMap[prevCategory as keyof typeof categoryMap] || contentCategories.en[0];
      } else {
        const arabicKey = Object.keys(categoryMap).find(key => categoryMap[key as keyof typeof categoryMap] === prevCategory);
        return arabicKey || contentCategories.ar[0];
      }
    });
  }, [language]);


  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      setDevices(DEVICE_LIST);
      setIsLoading(false);
    }, 1000); 
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!isLoading) {
      const lowercasedQuery = searchQuery.toLowerCase();
      const results = devices.filter(device => {
        const matchesCategory = selectedCategory === allCategoryKey || (language === 'ar' ? device.arabicCategory : device.category) === selectedCategory;
        const matchesSearch = device.name.toLowerCase().includes(lowercasedQuery) ||
                              device.arabicName.toLowerCase().includes(lowercasedQuery);
        return matchesCategory && matchesSearch;
      });
      setFilteredDevices(results);
    }
  }, [searchQuery, selectedCategory, devices, isLoading, language, allCategoryKey]);

  const handleSelectDevice = (device: MedicalDevice) => {
    setSelectedDevice(device);
  };

  const handleCloseModal = () => {
    setSelectedDevice(null);
  };
  
  const handleSelectArticle = (article: Article) => {
    setSelectedArticle(article);
  };
  
  const handleCloseArticleModal = () => {
    setSelectedArticle(null);
  };

  const handleSelectBook = (book: Book) => {
    setSelectedBook(book);
  };

  const handleCloseBookModal = () => {
    setSelectedBook(null);
  };

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'ar' ? 'en' : 'ar');
  };

  const categories = [allCategoryKey, ...Array.from(new Set(devices.map(d => language === 'ar' ? d.arabicCategory : d.category)))];
  
  const currentTitleInfo = (mainTitles[language] as any)[activeContentCategory] || (mainTitles[language] as any)[contentCategories[language][0]];
  
  const renderContent = () => {
    const isDeviceSection = activeContentCategory === contentCategories.ar[0] || activeContentCategory === contentCategories.en[0];
    const isBookSection = activeContentCategory === contentCategories.ar[1] || activeContentCategory === contentCategories.en[1];
    const isArticleSection = activeContentCategory === contentCategories.ar[2] || activeContentCategory === contentCategories.en[2];

    if (isDeviceSection) {
      return (
        <>
          <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} language={language} />
          {!isLoading && <CategoryFilter categories={categories} selectedCategory={selectedCategory} onSelectCategory={setSelectedCategory} />}
          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {Array.from({ length: 8 }).map((_, index) => <SkeletonCard key={index} />)}
            </div>
          ) : filteredDevices.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {filteredDevices.map(device => (
                <DeviceCard key={device.id} device={device} onSelect={handleSelectDevice} language={language} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <div className="inline-block bg-teal-100 dark:bg-teal-900/50 text-teal-600 dark:text-teal-400 p-6 rounded-full text-5xl mb-4">
                  <i className="fa-solid fa-magnifying-glass"></i>
              </div>
              <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-100">
                  {language === 'ar' ? 'لا توجد نتائج' : 'No Results Found'}
              </h3>
              <p className="text-lg text-gray-500 dark:text-gray-400 mt-2">
                  {language === 'ar' ? 'لم يتم العثور على أجهزة تطابق بحثك. حاول استخدام مصطلحات أو فئات مختلفة.' : 'No devices matched your search. Try different keywords or categories.'}
              </p>
            </div>
          )}
        </>
      );
    }

    if (isBookSection) {
      return (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 animate-fade-in-up">
            {BOOK_LIST.map(book => (
                <BookCard key={book.id} book={book} language={language} onSelect={handleSelectBook} />
            ))}
        </div>
      );
    }

    if (isArticleSection) {
      return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-fade-in-up">
            {ARTICLE_LIST.map(article => (
                <ArticleCard key={article.id} article={article} language={language} onSelect={handleSelectArticle} />
            ))}
        </div>
      );
    }
    
    // Fallback to PlaceholderContent for other sections
    const placeholderInfo = (placeholderData[language] as any)[activeContentCategory];
    if (placeholderInfo) {
        return (
            <PlaceholderContent
                title={placeholderInfo.title}
                message={placeholderInfo.message}
                icon={placeholderInfo.icon}
            />
        );
    }

    return null;
  };

  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen text-gray-800 dark:text-gray-200 font-sans">
      <Header 
        isDarkMode={isDarkMode} 
        toggleDarkMode={() => setIsDarkMode(!isDarkMode)}
        language={language}
        toggleLanguage={toggleLanguage}
      />
      <main className="container mx-auto p-4 md:p-8">
        <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-extrabold text-teal-600 dark:text-teal-500 mb-2">
                {currentTitleInfo.title}
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-400">
                {currentTitleInfo.subtitle}
            </p>
        </div>
        
        <ContentSwitcher 
            contentCategories={contentCategories[language]} 
            activeCategory={activeContentCategory} 
            onSelectCategory={setActiveContentCategory} 
        />
        
        {renderContent()}

      </main>

      {selectedDevice && (
        <DeviceDetailModal 
          device={selectedDevice} 
          onClose={handleCloseModal} 
          language={language}
        />
      )}
      {selectedArticle && (
        <ArticleDetailModal
          article={selectedArticle}
          onClose={handleCloseArticleModal}
          language={language}
        />
      )}
      {selectedBook && (
        <BookDetailModal
          book={selectedBook}
          onClose={handleCloseBookModal}
          language={language}
        />
      )}
      <Chatbot language={language} />
    </div>
  );
};

export default App;

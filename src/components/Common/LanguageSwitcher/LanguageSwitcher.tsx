'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';

const LanguageSwitcher = () => {
  const router = useRouter();
  const pathname = usePathname();
  const [currentLang, setCurrentLang] = useState('vi');

  useEffect(() => {
    // Lấy ngôn ngữ hiện tại từ URL
    const lang = pathname.split('/')[1];
    if (lang === 'vi' || lang === 'ja') {
      setCurrentLang(lang);
    }
  }, [pathname]);

  const changeLanguage = (lang: string) => {
    setCurrentLang(lang);
    // Tạo URL mới với locale mới
    const newPath = pathname.replace(/^\/[a-z]{2}/, `/${lang}`);
    router.push(newPath);
  };

  return (
    <div className="flex items-center space-x-2">
      <button
        onClick={() => changeLanguage('vi')}
        className={`p-1 rounded-full transition-all duration-300 border-2 ${
          currentLang === 'vi' ? 'border-blue-500' : 'border-transparent opacity-50 hover:opacity-100'
        }`}
      >
        <img
          src="/images/flags/vietnam.png"
          alt="Vietnamese"
          width={24}
          height={24}
          className="rounded-full"
        />
      </button>
      <button
        onClick={() => changeLanguage('ja')}
        className={`p-1 rounded-full transition-all duration-300 border-2 ${
          currentLang === 'ja' ? 'border-blue-500' : 'border-transparent opacity-50 hover:opacity-100'
        }`}
      >
        <img
          src="/images/flags/japan.png"
          alt="Japanese"
          width={24}
          height={24}
          className="rounded-full"
        />
      </button>
    </div>
  );
};

export default LanguageSwitcher; 
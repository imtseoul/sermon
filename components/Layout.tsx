import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const getNavClass = (path: string) => {
    const isActive = location.pathname === path;
    return `flex flex-col items-center justify-center gap-1 ${
      isActive ? 'text-primary' : 'text-gray-400 hover:text-gray-600'
    } w-full py-1`;
  };

  return (
    <div className="relative flex h-full min-h-screen w-full flex-col max-w-md mx-auto overflow-x-hidden bg-background border-x border-gray-200 shadow-2xl">
      {/* Main Content */}
      <main className="flex-1 pb-20">
        {children}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 w-full max-w-md bg-white border-t border-gray-100 pb-safe pt-2 px-2 z-50">
        <div className="grid grid-cols-4 h-14">
          <button className={getNavClass('/')} onClick={() => navigate('/')}>
            <span className={`material-symbols-outlined ${location.pathname === '/' ? 'filled' : ''}`}>home</span>
            <span className="text-[10px] font-medium">홈</span>
          </button>
          <button className={getNavClass('/series')} onClick={() => navigate('/series')}>
            <span className={`material-symbols-outlined ${location.pathname === '/series' ? 'filled' : ''}`}>library_books</span>
            <span className="text-[10px] font-medium">시리즈</span>
          </button>
          <button className={getNavClass('/scripture')} onClick={() => navigate('/scripture')}>
            <span className={`material-symbols-outlined ${location.pathname === '/scripture' ? 'filled' : ''}`}>menu_book</span>
            <span className="text-[10px] font-medium">성경별</span>
          </button>
          <button className={getNavClass('/menu')} onClick={() => {}}>
            <span className="material-symbols-outlined">menu</span>
            <span className="text-[10px] font-medium">메뉴</span>
          </button>
        </div>
        {/* Safe area spacer */}
        <div className="h-4 w-full bg-white"></div>
      </nav>
    </div>
  );
};
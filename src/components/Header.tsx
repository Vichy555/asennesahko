import React, { useState, useEffect } from 'react';
import { Zap, Phone } from 'lucide-react';

interface HeaderProps {
  currentPage: 'home' | 'contact' | 'services';
  onNavigate: (page: 'home' | 'contact' | 'services') => void;
}

function Header({ currentPage, onNavigate }: HeaderProps) {
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const controlHeader = () => {
      if (typeof window !== 'undefined') {
        if (window.scrollY > lastScrollY && window.scrollY > 100) {
          // Scrolling down & past 100px
          setIsVisible(false);
        } else {
          // Scrolling up
          setIsVisible(true);
        }
        setLastScrollY(window.scrollY);
      }
    };

    if (typeof window !== 'undefined') {
      window.addEventListener('scroll', controlHeader);
      return () => {
        window.removeEventListener('scroll', controlHeader);
      };
    }
  }, [lastScrollY]);

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 bg-white shadow-sm border-b border-gray-100 transition-transform duration-300 ${
        isVisible ? 'translate-y-0' : '-translate-y-full'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button
            onClick={() => {
              onNavigate('home');
              setTimeout(() => {
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }, 100);
            }}
            className="flex items-center hover:opacity-80 transition-opacity"
          >
            <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center mr-3">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-slate-900">Asenne Sähkö Oy</span>
          </button>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => {
                onNavigate('home');
                setTimeout(() => {
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }, 100);
              }}
              className={`font-medium transition-colors ${
                currentPage === 'home'
                  ? 'text-orange-600'
                  : 'text-slate-700 hover:text-orange-600'
              }`}
            >
              Etusivu
            </button>
            <button
              onClick={() => {
                onNavigate('services');
                setTimeout(() => {
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }, 100);
              }}
              className={`font-medium transition-colors ${
                currentPage === 'services'
                  ? 'text-orange-600'
                  : 'text-slate-700 hover:text-orange-600'
              }`}
            >
              Palvelut
            </button>
            <button
              onClick={() => {
                onNavigate('contact');
                setTimeout(() => {
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }, 100);
              }}
              className={`font-medium transition-colors ${
                currentPage === 'contact'
                  ? 'text-orange-600'
                  : 'text-slate-700 hover:text-orange-600'
              }`}
            >
              Yhteystiedot
            </button>
            <a
              href="tel:045 124 2704"
              className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg font-medium transition-colors"
            >
              <Phone className="w-4 h-4 inline mr-2" />
              045 124 2704
            </a>
          </nav>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <a
              href="tel:045 124 2704"
              className="bg-orange-500 hover:bg-orange-600 text-white px-3 py-2 rounded-lg text-sm font-medium transition-colors"
            >
              <Phone className="w-4 h-4 inline mr-1" />
              Soita
            </a>
          </div>
        </div>

        {/* Mobile navigation */}
        <div className="md:hidden border-t border-gray-100 py-3">
          <div className="flex space-x-6">
            <button
              onClick={() => {
                onNavigate('home');
                setTimeout(() => {
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }, 100);
              }}
              className={`font-medium transition-colors ${
                currentPage === 'home'
                  ? 'text-orange-600'
                  : 'text-slate-700 hover:text-orange-600'
              }`}
            >
              Etusivu
            </button>
            <button
              onClick={() => {
                onNavigate('services');
                setTimeout(() => {
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }, 100);
              }}
              className={`font-medium transition-colors ${
                currentPage === 'services'
                  ? 'text-orange-600'
                  : 'text-slate-700 hover:text-orange-600'
              }`}
            >
              Palvelut
            </button>
            <button
              onClick={() => {
                onNavigate('contact');
                setTimeout(() => {
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }, 100);
              }}
              className={`font-medium transition-colors ${
                currentPage === 'contact'
                  ? 'text-orange-600'
                  : 'text-slate-700 hover:text-orange-600'
              }`}
            >
              Yhteystiedot
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
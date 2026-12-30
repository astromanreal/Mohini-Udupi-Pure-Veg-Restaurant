import React, { useEffect, useState } from 'react';
import {
  INITIAL_MENU_ITEMS,
  MenuItem,
  PageId,
  RESTAURANT,
} from './data/restaurant';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { MenuPage } from './pages/MenuPage';
import { GalleryOwnerPage } from './pages/GalleryOwnerPage';
import { AboutReviewsPage } from './pages/AboutReviewsPage';
import { ContactPage } from './pages/ContactPage';

const THEME_KEY = 'mohini-udupi-theme';
const PRICES_KEY = 'mohini-udupi-menu-prices';
const OWNER_PHOTO_KEY = 'mohini-udupi-owner-photo';

function getPageFromHash(): PageId {
  const hash = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  if (hash === 'menu' || hash === 'gallery' || hash === 'about' || hash === 'contact') {
    return hash;
  }
  return 'home';
}

function getInitialTheme(): 'light' | 'dark' {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'dark' || saved === 'light') return saved;
  } catch {
    // ignore
  }
  if (typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    return 'dark';
  }
  return 'light';
}

function loadMenuItems(): MenuItem[] {
  try {
    const raw = localStorage.getItem(PRICES_KEY);
    if (!raw) return INITIAL_MENU_ITEMS;
    const priceMap = JSON.parse(raw) as Record<string, number>;
    return INITIAL_MENU_ITEMS.map((item) => {
      const custom = priceMap[item.id];
      return typeof custom === 'number' && custom > 0 ? { ...item, price: custom } : item;
    });
  } catch {
    return INITIAL_MENU_ITEMS;
  }
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(() =>
    typeof window !== 'undefined' ? getPageFromHash() : 'home'
  );
  const [menuCategoryHint, setMenuCategoryHint] = useState<string | undefined>(undefined);
  const [theme, setTheme] = useState<'light' | 'dark'>(getInitialTheme);
  const [menuItems, setMenuItems] = useState<MenuItem[]>(loadMenuItems);
  const [ownerPhoto, setOwnerPhoto] = useState<string | null>(() => {
    try {
      return localStorage.getItem(OWNER_PHOTO_KEY);
    } catch {
      return null;
    }
  });

  // Sync theme class on <html> and persist in localStorage
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // ignore
    }
  }, [theme]);

  // Keep page title updated per view for SEO & browser tabs
  useEffect(() => {
    const titles: Record<PageId, string> = {
      home: `${RESTAURANT.name} | Verna, Goa`,
      menu: `Menu & Prices (₹) | ${RESTAURANT.name}`,
      gallery: `Gallery & Owner | ${RESTAURANT.name}`,
      about: `About & Reviews (3.6/5) | ${RESTAURANT.name}`,
      contact: `Contact & Location | ${RESTAURANT.name}`,
    };
    document.title = titles[activePage];
  }, [activePage]);

  // Listen for browser back/forward hash navigation
  useEffect(() => {
    const onHashChange = () => setActivePage(getPageFromHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = (page: PageId, category?: string) => {
    setMenuCategoryHint(page === 'menu' ? category : undefined);
    setActivePage(page);
    const nextHash = page === 'home' ? '#/' : `#/${page}`;
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleUpdatePrice = (id: string, newPrice: number) => {
    setMenuItems((prev) => {
      const updated = prev.map((item) => (item.id === id ? { ...item, price: newPrice } : item));
      try {
        const priceMap: Record<string, number> = {};
        for (const item of updated) {
          priceMap[item.id] = item.price;
        }
        localStorage.setItem(PRICES_KEY, JSON.stringify(priceMap));
      } catch {
        // ignore
      }
      return updated;
    });
  };

  const handleResetPrices = () => {
    setMenuItems(INITIAL_MENU_ITEMS);
    try {
      localStorage.removeItem(PRICES_KEY);
    } catch {
      // ignore
    }
  };

  const handleUploadOwnerPhoto = (dataUrl: string) => {
    setOwnerPhoto(dataUrl);
    try {
      localStorage.setItem(OWNER_PHOTO_KEY, dataUrl);
    } catch {
      // ignore storage overflow if large image
    }
  };

  const handleClearOwnerPhoto = () => {
    setOwnerPhoto(null);
    try {
      localStorage.removeItem(OWNER_PHOTO_KEY);
    } catch {
      // ignore
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF6EE] text-[#1D231E] dark:bg-[#121613] dark:text-[#F4EFE6]">
      <Navbar
        activePage={activePage}
        onNavigate={handleNavigate}
        theme={theme}
        onToggleTheme={handleToggleTheme}
      />

      <main className="flex-1">
        {activePage === 'home' && (
          <HomePage
            menuItems={menuItems}
            onNavigate={handleNavigate}
            ownerPhoto={ownerPhoto}
            onUploadOwnerPhoto={handleUploadOwnerPhoto}
            onClearOwnerPhoto={handleClearOwnerPhoto}
          />
        )}
        {activePage === 'menu' && (
          <MenuPage
            key={menuCategoryHint || 'all-menu'}
            menuItems={menuItems}
            initialCategory={menuCategoryHint}
            onUpdatePrice={handleUpdatePrice}
            onResetPrices={handleResetPrices}
          />
        )}
        {activePage === 'gallery' && (
          <GalleryOwnerPage
            ownerPhoto={ownerPhoto}
            onUploadOwnerPhoto={handleUploadOwnerPhoto}
            onClearOwnerPhoto={handleClearOwnerPhoto}
          />
        )}
        {activePage === 'about' && <AboutReviewsPage />}
        {activePage === 'contact' && <ContactPage />}
      </main>

      <Footer activePage={activePage} onNavigate={handleNavigate} />
    </div>
  );
}

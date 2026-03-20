import React, { useState } from 'react';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import { 
  Utensils, 
  Soup, 
  Flame, 
  Fish, 
  Pizza, 
  Cookie, 
  IceCream,
  Globe,
  Shuffle,
  RefreshCw
} from 'lucide-react';
import { categories, menus } from './data/menus';
import './App.css';

const iconMap = {
  Utensils,
  Soup,
  Flame,
  Fish,
  Pizza,
  Cookie,
  IceCream,
  Globe
};

function App() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedMenu, setSelectedMenu] = useState(null);
  const [isShuffling, setIsShuffling] = useState(false);

  const filteredMenus = activeCategory === 'all' 
    ? menus 
    : menus.filter(menu => menu.category === activeCategory);

  const handleShuffle = () => {
    if (isShuffling) return;
    
    setIsShuffling(true);
    setSelectedMenu(null);

    // Simulate shuffling animation delay
    setTimeout(() => {
      const randomIndex = Math.floor(Math.random() * filteredMenus.length);
      setSelectedMenu(filteredMenus[randomIndex]);
      setIsShuffling(false);
    }, 1500);
  };

  return (
    <div className="app-container">
      <header className="header">
        <Motion.h1 
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          Luncher
        </Motion.h1>
        <Motion.p
          initial={{ y: -10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          Can't decide? Let us pick your lunch!
        </Motion.p>
      </header>

      <div className="category-filter">
        {categories.map((cat, index) => {
          const Icon = iconMap[cat.icon] || Utensils;
          return (
            <Motion.button
              key={cat.id}
              className={`category-btn ${activeCategory === cat.id ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat.id)}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              <Icon size={18} />
              {cat.name}
            </Motion.button>
          );
        })}
      </div>

      <main className="main-card">
        <div className="result-container">
          <AnimatePresence mode="wait">
            {isShuffling ? (
              <Motion.div
                key="shuffling"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="shuffling-indicator"
              >
                <Motion.div
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                >
                  <RefreshCw size={48} color="var(--primary-color)" />
                </Motion.div>
                <p style={{ marginTop: '1rem', fontWeight: 600 }}>Shuffling...</p>
              </Motion.div>
            ) : selectedMenu ? (
              <Motion.div
                key="result"
                initial={{ scale: 0.8, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                transition={{ type: "spring", damping: 12, stiffness: 200 }}
              >
                <span className="result-category">{selectedMenu.category}</span>
                <h2 className="result-name">{selectedMenu.name}</h2>
                <p className="result-description">{selectedMenu.description}</p>
              </Motion.div>
            ) : (
              <Motion.div
                key="placeholder"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <Utensils size={64} color="#ddd" />
                <p style={{ marginTop: '1rem', color: '#aaa' }}>Select a category and shuffle!</p>
              </Motion.div>
            )}
          </AnimatePresence>
        </div>

        <button 
          className="shuffle-btn" 
          onClick={handleShuffle}
          disabled={isShuffling || filteredMenus.length === 0}
        >
          <Shuffle size={24} />
          {selectedMenu ? 'Try Again' : 'Pick for Me'}
        </button>
      </main>

      <footer className="footer">
        <p>© 2026 Luncher. Happy Eating!</p>
      </footer>
    </div>
  );
}

export default App;

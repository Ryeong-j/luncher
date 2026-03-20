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
  RefreshCw,
  Plus,
  X,
  Target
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
  const [mode, setMode] = useState('random'); // 'random' or 'ladder'
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedMenu, setSelectedMenu] = useState(null);
  const [isShuffling, setIsShuffling] = useState(false);
  
  // Custom menu for ladder game
  const [customInput, setCustomInput] = useState('');
  const [customMenus, setCustomMenus] = useState([]);

  const filteredMenus = activeCategory === 'all' 
    ? menus 
    : menus.filter(menu => menu.category === activeCategory);

  const handleShuffle = () => {
    if (isShuffling) return;
    
    setIsShuffling(true);
    setSelectedMenu(null);

    const targetList = mode === 'random' ? filteredMenus : customMenus;

    if (targetList.length === 0) {
      setIsShuffling(false);
      return;
    }

    setTimeout(() => {
      const randomIndex = Math.floor(Math.random() * targetList.length);
      const result = targetList[randomIndex];
      setSelectedMenu(mode === 'random' ? result : { name: result, category: '나의 선택', description: '직접 고른 메뉴 중 하나가 당첨되었습니다!' });
      setIsShuffling(false);
    }, 1500);
  };

  const addCustomMenu = () => {
    if (customInput.trim()) {
      setCustomMenus([...customMenus, customInput.trim()]);
      setCustomInput('');
    }
  };

  const removeCustomMenu = (index) => {
    setCustomMenus(customMenus.filter((_, i) => i !== index));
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
          오늘 뭐 먹을지 고민되시나요? Luncher가 정해드립니다!
        </Motion.p>
      </header>

      <div className="mode-selector">
        <button 
          className={`mode-btn ${mode === 'random' ? 'active' : ''}`}
          onClick={() => { setMode('random'); setSelectedMenu(null); }}
        >
          랜덤 추천
        </button>
        <button 
          className={`mode-btn ${mode === 'ladder' ? 'active' : ''}`}
          onClick={() => { setMode('ladder'); setSelectedMenu(null); }}
        >
          내가 정하기 (사다리)
        </button>
      </div>

      {mode === 'random' ? (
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
      ) : (
        <div style={{ width: '100%', maxWidth: '500px' }}>
          <div className="ladder-input-group">
            <input 
              type="text" 
              className="ladder-input" 
              placeholder="먹고 싶은 메뉴를 입력하세요" 
              value={customInput}
              onChange={(e) => setCustomInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && addCustomMenu()}
            />
            <button className="add-btn" onClick={addCustomMenu}>
              <Plus size={24} />
            </button>
          </div>
          <div className="custom-menu-list">
            <AnimatePresence>
              {customMenus.map((menu, index) => (
                <Motion.div 
                  key={index}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0, opacity: 0 }}
                  className="custom-menu-item"
                >
                  {menu}
                  <button className="remove-btn" onClick={() => removeCustomMenu(index)}>
                    <X size={14} />
                  </button>
                </Motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      )}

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
                <p style={{ marginTop: '1rem', fontWeight: 600 }}>메뉴를 고르는 중...</p>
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
                {mode === 'random' ? (
                  <>
                    <Utensils size={64} color="#ddd" />
                    <p style={{ marginTop: '1rem', color: '#aaa' }}>카테고리를 선택하고 버튼을 눌러보세요!</p>
                  </>
                ) : (
                  <>
                    <Target size={64} color="#ddd" />
                    <p style={{ marginTop: '1rem', color: '#aaa' }}>메뉴를 추가하고 사다리를 돌려보세요!</p>
                  </>
                )}
              </Motion.div>
            )}
          </AnimatePresence>
        </div>

        <button 
          className="shuffle-btn" 
          onClick={handleShuffle}
          disabled={isShuffling || (mode === 'random' ? filteredMenus.length === 0 : customMenus.length === 0)}
        >
          <Shuffle size={24} />
          {selectedMenu ? '다시 고르기' : mode === 'random' ? '메뉴 추천받기' : '사다리 타기'}
        </button>
      </main>

      <footer className="footer">
        <p>© 2026 Luncher. 맛있는 식사 되세요!</p>
      </footer>
    </div>
  );
}

export default App;

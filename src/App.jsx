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
  Target,
  Rocket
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
  
  // Visual index for ladder game animation
  const [visualIndex, setVisualIndex] = useState(-1);
  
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
    setVisualIndex(-1);

    const targetList = mode === 'random' ? filteredMenus : customMenus;

    if (targetList.length === 0) {
      setIsShuffling(false);
      return;
    }

    if (mode === 'ladder') {
      // Ladder game animation logic
      let count = 0;
      const totalSteps = 15 + Math.floor(Math.random() * 10);
      const interval = setInterval(() => {
        setVisualIndex(count % targetList.length);
        count++;
        if (count >= totalSteps) {
          clearInterval(interval);
          const finalIndex = Math.floor(Math.random() * targetList.length);
          setVisualIndex(finalIndex);
          setSelectedMenu({ 
            name: targetList[finalIndex], 
            category: '나의 선택 ✨', 
            description: '축하합니다! 오늘 고르신 메뉴 중에서 이게 딱이네요!' 
          });
          setIsShuffling(false);
        }
      }, 100);
    } else {
      // Random recommendation mode
      setTimeout(() => {
        const randomIndex = Math.floor(Math.random() * targetList.length);
        setSelectedMenu(targetList[randomIndex]);
        setIsShuffling(false);
      }, 1500);
    }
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
          transition={{ type: "spring", damping: 10, stiffness: 100 }}
        >
          Luncher <Rocket className="rocket-icon" size={40} fill="#ff8fa3" color="#ff4d6d" />
        </Motion.h1>
        <Motion.p
          initial={{ y: -10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          오늘 뭐 먹을지 고민되시나요? Luncher가 슝~ 정해드립니다! 🚀
        </Motion.p>
      </header>

      <div className="mode-selector">
        <button 
          className={`mode-btn ${mode === 'random' ? 'active' : ''}`}
          onClick={() => { setMode('random'); setSelectedMenu(null); setVisualIndex(-1); }}
        >
          메뉴 추천 🍱
        </button>
        <button 
          className={`mode-btn ${mode === 'ladder' ? 'active' : ''}`}
          onClick={() => { setMode('ladder'); setSelectedMenu(null); setVisualIndex(-1); }}
        >
          직접 고르기 🎯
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
                whileHover={{ y: -3, scale: 1.05 }}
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
              placeholder="먹고 싶은 메뉴를 하나씩 입력해봐요!" 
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
                    <X size={12} />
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
            {isShuffling && mode === 'random' ? (
              <Motion.div
                key="shuffling-random"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="shuffling-indicator"
              >
                <Motion.div
                  animate={{ rotate: 360, scale: [1, 1.2, 1] }}
                  transition={{ repeat: Infinity, duration: 1, ease: "easeInOut" }}
                >
                  <RefreshCw size={64} color="#ff8fa3" />
                </Motion.div>
                <p style={{ marginTop: '1.5rem', fontWeight: 700, fontSize: '1.2rem' }}>맛있는 메뉴를 고르고 있어요... 😋</p>
              </Motion.div>
            ) : mode === 'ladder' && (isShuffling || visualIndex !== -1) ? (
              <Motion.div
                key="ladder-viz"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="ladder-visual-container"
              >
                {customMenus.map((menu, idx) => (
                  <div 
                    key={idx} 
                    className={`ladder-item ${visualIndex === idx ? 'highlighted' : ''}`}
                  >
                    {visualIndex === idx && <span style={{ marginRight: '10px' }}>👉</span>}
                    {menu}
                    {visualIndex === idx && <span style={{ marginLeft: '10px' }}>👈</span>}
                  </div>
                ))}
              </Motion.div>
            ) : selectedMenu ? (
              <Motion.div
                key="result"
                initial={{ scale: 0.5, opacity: 0, rotate: -5 }}
                animate={{ scale: 1, opacity: 1, rotate: 0 }}
                transition={{ type: "spring", damping: 10, stiffness: 200 }}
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
                    <Motion.div
                      animate={{ y: [0, -10, 0] }}
                      transition={{ repeat: Infinity, duration: 2 }}
                    >
                      <Utensils size={80} color="#ff8fa3" strokeWidth={1.5} />
                    </Motion.div>
                    <p style={{ marginTop: '1.5rem', color: '#718096', fontWeight: 600 }}>오늘의 운세를 맡겨보세요! ✨</p>
                  </>
                ) : (
                  <>
                    <Motion.div
                      animate={{ rotate: [0, 10, -10, 0] }}
                      transition={{ repeat: Infinity, duration: 3 }}
                    >
                      <Target size={80} color="#38b2ac" strokeWidth={1.5} />
                    </Motion.div>
                    <p style={{ marginTop: '1.5rem', color: '#718096', fontWeight: 600 }}>메뉴를 넣고 사다리를 타보세요! 🎯</p>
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
          {isShuffling ? <RefreshCw className="animate-spin" size={24} /> : <Shuffle size={24} />}
          {selectedMenu ? '다시 고를까요? 🔄' : mode === 'random' ? '메뉴 슝~ 추천받기! 🚀' : '사다리 타기! 🪜'}
        </button>
      </main>

      <footer className="footer">
        <p>❤️ 2026 Luncher. 배부르고 행복한 하루 되세요! ❤️</p>
      </footer>
    </div>
  );
}

export default App;

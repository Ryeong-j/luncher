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
  const [mode, setMode] = useState('random'); // 'random' or 'roulette'
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedMenu, setSelectedMenu] = useState(null);
  const [isShuffling, setIsShuffling] = useState(false);
  
  // Visual index for roulette animation
  const [visualIndex, setVisualIndex] = useState(-1);
  
  // Custom menu for roulette
  const [customInput, setCustomInput] = useState('');
  const [customMenus, setCustomMenus] = useState([]);

  const filteredMenus = activeCategory === 'all' 
    ? menus 
    : menus.filter(menu => {
        const categoryObj = categories.find(c => c.id === activeCategory);
        return menu.category === categoryObj?.name;
      });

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

    if (mode === 'roulette') {
      // Roulette animation logic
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
            category: '오늘의 선택 ✨', 
            description: '축하합니다! 선택하신 리스트 중에서 이 메뉴가 당첨되었습니다.' 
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
          Luncher <Rocket className="rocket-icon" size={48} fill="#ff6b35" color="#e63946" />
        </Motion.h1>
        <Motion.p
          initial={{ y: -10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          오늘의 점심 메뉴, Luncher가 추천해 드립니다. 🚀
        </Motion.p>
      </header>

      <div className="mode-selector">
        <button 
          className={`mode-btn ${mode === 'random' ? 'active' : ''}`}
          onClick={() => { setMode('random'); setSelectedMenu(null); setVisualIndex(-1); }}
        >
          메뉴 추천
        </button>
        <button 
          className={`mode-btn ${mode === 'roulette' ? 'active' : ''}`}
          onClick={() => { setMode('roulette'); setSelectedMenu(null); setVisualIndex(-1); }}
        >
          룰렛 돌리기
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
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.2, delay: index * 0.03 }}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <Icon size={24} color={activeCategory === cat.id ? 'var(--primary-color)' : 'var(--text-secondary)'} />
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
              placeholder="직접 먹고 싶은 메뉴를 입력하세요" 
              value={customInput}
              onChange={(e) => setCustomInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && addCustomMenu()}
            />
            <button className="add-btn" onClick={addCustomMenu}>
              <Plus size={28} />
            </button>
          </div>
          <div className="custom-menu-list">
            <AnimatePresence>
              {customMenus.map((menu, index) => (
                <Motion.div 
                  key={index}
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.8, opacity: 0 }}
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
              >
                <Motion.div
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                >
                  <RefreshCw size={64} color="var(--primary-color)" />
                </Motion.div>
                <p style={{ marginTop: '1.5rem', fontWeight: 700, fontSize: '1.2rem', color: 'var(--primary-color)' }}>
                  메뉴를 고르고 있습니다...
                </p>
              </Motion.div>
            ) : mode === 'roulette' && (isShuffling || visualIndex !== -1) ? (
              <Motion.div
                key="roulette-viz"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="roulette-visual-container"
              >
                {customMenus.map((menu, idx) => (
                  <div 
                    key={idx} 
                    className={`roulette-item ${visualIndex === idx ? 'highlighted' : ''}`}
                  >
                    {menu}
                  </div>
                ))}
              </Motion.div>
            ) : selectedMenu ? (
              <Motion.div
                key="result"
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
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
                    <Utensils size={80} color="#cbd5e1" strokeWidth={1.5} />
                    <p style={{ marginTop: '1.5rem', color: '#94a3b8', fontWeight: 600 }}>
                      카테고리를 선택하고 버튼을 클릭하세요!
                    </p>
                  </>
                ) : (
                  <>
                    <Target size={80} color="#cbd5e1" strokeWidth={1.5} />
                    <p style={{ marginTop: '1.5rem', color: '#94a3b8', fontWeight: 600 }}>
                      메뉴를 추가하고 룰렛을 돌려보세요!
                    </p>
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
          {selectedMenu ? '다시 고르기' : mode === 'random' ? '메뉴 추천받기' : '룰렛 돌리기'}
        </button>
      </main>

      <footer className="footer">
        <p>© 2026 Luncher. 맛있는 점심 식사 되세요!</p>
      </footer>
    </div>
  );
}

export default App;

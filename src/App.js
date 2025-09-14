import React, { useMemo, useState } from 'react';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { dishes as ALL_DISHES } from './data/mockDishes';
import Filters from './components/Filters';
import DishList from './components/DishList';
import IngredientPage from './pages/IngredientPage';

const CATEGORIES = ['STARTER', 'MAIN COURSE', 'DESSERT', 'SIDES'];

export default function App() {
  const [activeCategory, setActiveCategory] = useState('MAIN COURSE');
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState({ VEG: false, NON_VEG: false }); // toggles
  const [selectedIds, setSelectedIds] = useState(new Set());

  const navigate = useNavigate();
  const { pathname } = useLocation();
  const isListing = pathname === '/' || pathname === '';

  const selectedCountsByCategory = useMemo(() => {
    const map = new Map(CATEGORIES.map(c => [c, 0]));
    selectedIds.forEach(id => {
      const d = ALL_DISHES.find(x => x.id === id);
      if (d && map.has(d.mealType)) map.set(d.mealType, map.get(d.mealType) + 1);
    });
    return map;
  }, [selectedIds]);

  const filtered = useMemo(() => {
    let items = ALL_DISHES.filter(d => d.mealType === activeCategory);

    const term = searchTerm.trim().toLowerCase();
    if (term) items = items.filter(d => d.name.toLowerCase().includes(term));

    const vegOn = typeFilter.VEG;
    const nonVegOn = typeFilter.NON_VEG;
    if (vegOn && !nonVegOn) items = items.filter(d => d.type === 'VEG');
    if (!vegOn && nonVegOn) items = items.filter(d => d.type !== 'VEG');
    return items;
  }, [activeCategory, searchTerm, typeFilter]);

  const onAdd = (id) => setSelectedIds(prev => new Set(prev).add(id));
  const onRemove = (id) => setSelectedIds(prev => { const n = new Set(prev); n.delete(id); return n; });
  const onOpenIngredient = (dishId) => navigate(`/ingredients/${dishId}`);

  return (
    <div className="app-container">
      <Routes>
        <Route
          path="/"
          element={
            <>
              <div className="page-title">Menu</div>
              <Filters
                categories={CATEGORIES}
                activeCategory={activeCategory}
                onCategoryChange={setActiveCategory}
                searchTerm={searchTerm}
                onSearchChange={setSearchTerm}
                typeFilter={typeFilter}
                onTypeChange={(key) => setTypeFilter(t => ({ ...t, [key]: !t[key] }))}
                selectedCountsByCategory={selectedCountsByCategory}
              />
              <div className="section-header">
                {activeCategory} Selected ({selectedCountsByCategory.get(activeCategory) || 0})
              </div>
              
              <div className="section-header">
                {activeCategory} Selected ({selectedCountsByCategory.get(activeCategory) || 0})
                <span className="pill-small"> 
                  <span role="img" aria-label="veg">🟢</span> 
                  <span role="img" aria-label="nonveg">🔴</span>
                </span>
              </div>

              <div className="h2">North Indian <span className="chev">▾</span></div>
              <div className="hr" />

              <DishList
                dishes={filtered}
                selectedIds={selectedIds}
                onAdd={onAdd}
                onRemove={onRemove}
                onOpenIngredient={onOpenIngredient}
              />
              <div className="summary-bar">
                <div> Total Dish Selected <strong>{selectedIds.size}</strong> </div>
                <div>›</div>
              </div>
              <div className="footer-cta">
                <button className="btn primary" onClick={() => alert('Continue pressed (no nav required)')}>Continue</button>
              </div>

            </>
          }
        />
        <Route path="/ingredients/:id" element={<IngredientPage onBack={() => navigate('/')} />} />
      </Routes>
    </div>
  );
}

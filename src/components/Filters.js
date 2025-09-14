import React from 'react';

export default function Filters({
  categories,
  activeCategory,
  onCategoryChange,
  searchTerm,
  onSearchChange,
  typeFilter,
  onTypeChange,
  selectedCountsByCategory
}) {
  return (
    <div className="filters">
      <input
        className="search"
        placeholder="Search dish for your party…"
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
      />
      <div className="tabs">
        {categories.map(cat => {
          const count = selectedCountsByCategory.get(cat) || 0;
          const active = cat === activeCategory ? 'tab active' : 'tab';
          return (
            <button key={cat} className={active} onClick={() => onCategoryChange(cat)}>
              {cat} <span className="badge">{count}</span>
            </button>
          );
        })}
      </div>
      <div className="toggles">
        <label className={`toggle ${typeFilter.VEG ? 'on' : ''}`}>
          <input type="checkbox" checked={typeFilter.VEG} onChange={() => onTypeChange('VEG')} />
          Veg
        </label>
        <label className={`toggle ${typeFilter.NON_VEG ? 'on' : ''}`}>
          <input type="checkbox" checked={typeFilter.NON_VEG} onChange={() => onTypeChange('NON_VEG')} />
          Non-Veg
        </label>
      </div>
    </div>
  );
}

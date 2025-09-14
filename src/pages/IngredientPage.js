
import React, { useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { dishes, FALLBACK_IMG } from '../data/mockDishes';

function mockIngredientsFor(dish) {
  const base = [
    { name: 'Cauliflower', qty: '01 Pc' },
    { name: 'Mustard oil', qty: '1/2 litres' },
    { name: 'Tomato', qty: '01 Pc' },
  ];
  const extra = dish?.type === 'VEG'
    ? [{ name: 'Paneer', qty: '200 g' }]
    : [{ name: 'Chicken', qty: '500 g' }];
  return [...extra, ...base];
}

export default function IngredientPage({ onBack }) {
  const { id } = useParams();
  const dishId = Number(id);
  const dish = useMemo(() => dishes.find(d => d.id === dishId), [dishId]);
  const ings = useMemo(() => mockIngredientsFor(dish), [dish]);

  const img = (dish && (dish.image || (dish.category && dish.category.image))) || FALLBACK_IMG;

  return (
    <div className="ingredient-page">
      <div className="header-row">
        <button className="back" onClick={onBack}>‹</button>
        <div className="header-title">Ingredient list</div>
      </div>

      {dish ? (
        <>
          <div className="ingredient-card">
            <img src={img} alt={dish.name} />
            <div>
              <h2 className="ing-title">{dish.name}</h2>
              <p className="ing-desc">{dish.description}</p>
            </div>
          </div>

          <h3 className="ing-subtitle">Ingredients</h3>
          <div className="ing-note">For 2 people</div>
          <div className="ing-list">
            {ings.map((it, idx) => (
              <div key={idx} className="ing-row">
                <span>{it.name}</span>
                <span>{it.qty}</span>
              </div>
            ))}
          </div>
        </>
      ) : (
        <div style={{padding:'16px'}}>Dish not found.</div>
      )}
    </div>
  );
}

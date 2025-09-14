
import React from 'react';
import { FALLBACK_IMG } from '../data/mockDishes';

function truncate(text, len=64){
  if(!text) return '';
  return text.length > len ? text.slice(0, len - 3) + '...' : text;
}

export default function DishCard({ dish, isSelected, onAdd, onRemove, onOpenIngredient }) {
  const img = dish.image || (dish.category && dish.category.image) || FALLBACK_IMG;
  const readMore = dish.description && dish.description.length > 64;

  return (
    <div className={`dish-card ${isSelected ? 'selected' : ''}`}>
      <div className="dish-body">
        <div className="dish-title">
          {dish.name}
          {dish.type === 'VEG' ? <span className="dot veg" /> : <span className="dot nonveg" />}
        </div>
        <div className="dish-desc">
          {truncate(dish.description, 64)} {readMore && <span className="readmore">Read more</span>}
        </div>
        <div className="dish-actions">
          <button className="link" onClick={onOpenIngredient}>Ingredient</button>
        </div>
      </div>
      <div className="dish-img-wrap">
        <img className="dish-img" src={img} alt={dish.name} />
        {isSelected ? (
          <div className="remove-pill" onClick={onRemove}>Remove</div>
        ) : (
          <div className="add-pill" onClick={onAdd}>Add +</div>
        )}
      </div>
    </div>
  );
}

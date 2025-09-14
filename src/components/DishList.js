import React from 'react';
import DishCard from './DishCard';

export default function DishList({ dishes, selectedIds, onAdd, onRemove, onOpenIngredient }) {
  if (!dishes.length) return <div className="empty">No dishes found.</div>;
  return (
    <div className="dish-list">
      {dishes.map(d => (
        <DishCard
          key={d.id}
          dish={d}
          isSelected={selectedIds.has(d.id)}
          onAdd={() => onAdd(d.id)}
          onRemove={() => onRemove(d.id)}
          onOpenIngredient={() => onOpenIngredient(d.id)}
        />
      ))}
    </div>
  );
}

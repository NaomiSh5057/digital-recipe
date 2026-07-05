import React from 'react';
import RecipeCard from './RecipeCard';

const sectionStyle = {
  padding: 20,
  borderRadius: 22,
  background: '#f5f0ff',
  border: '1px solid rgba(149, 129, 255, 0.25)',
};

const headerStyle = {
  margin: '0 0 16px',
  color: '#4c2f8a',
};

const emptyStyle = {
  color: '#6b5fa1',
  fontSize: 15,
};

export default function MyFavorites({ favoriteRecipes, onToggleFavorite }) {
  return (
    <section style={sectionStyle}>
      <h2 style={headerStyle}>המועדפים שלי</h2>
      {favoriteRecipes.length === 0 ? (
        <div style={emptyStyle}>אין מתכונים שמורים כרגע. לחצו על ♥ כדי להוסיף מועדפים.</div>
      ) : (
        <div style={{ display: 'grid', gap: 12 }}>
          {favoriteRecipes.map(recipe => (
            <RecipeCard
              key={recipe.id}
              {...recipe}
              isFavorite={true}
              onToggleFavorite={() => onToggleFavorite(recipe.id)}
            />
          ))}
        </div>
      )}
    </section>
  );
}

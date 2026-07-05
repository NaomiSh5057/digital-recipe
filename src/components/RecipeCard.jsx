import React from 'react';

const cardStyle = {
  position: 'relative',
  borderRadius: 18,
  padding: 18,
  background: 'linear-gradient(135deg, #f8f0ff 0%, #f7f7ff 100%)',
  boxShadow: '0 12px 30px rgba(149, 129, 255, 0.12)',
  border: '1px solid rgba(180, 156, 255, 0.35)'
};

const titleStyle = {
  margin: '0 0 10px',
  color: '#5f3dc4'
};

const infoStyle = {
  fontSize: 14,
  color: '#6b5fa1',
  lineHeight: 1.6
};

const favoriteButtonStyle = {
  position: 'absolute',
  top: 12,
  right: 12,
  width: 36,
  height: 36,
  borderRadius: '50%',
  border: 'none',
  cursor: 'pointer',
  fontSize: 18,
  background: 'rgba(255, 255, 255, 0.85)',
  color: '#d6336c',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)'
};

export default function RecipeCard({ name, prepTime, category, isFavorite, onToggleFavorite }) {
  return (
    <div style={cardStyle}>
      <button
        type="button"
        style={favoriteButtonStyle}
        onClick={onToggleFavorite}
        aria-label={isFavorite ? 'הסר מהמועדפים' : 'הוסף למועדפים'}
      >
        {isFavorite ? '♥' : '♡'}
      </button>

      <h2 style={titleStyle}>{name}</h2>
      <div style={infoStyle}>
        <div>זמן הכנה: {prepTime}</div>
        <div>קטגוריה: {category}</div>
      </div>
    </div>
  );
}

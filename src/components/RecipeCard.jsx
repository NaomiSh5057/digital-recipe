import React from 'react';

const cardStyle = {
  border: '1px solid #ddd',
  borderRadius: 8,
  padding: 12,
  background: '#fff',
  boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
};

export default function RecipeCard({ name, prepTime, category }) {
  return (
    <div style={cardStyle}>
      <h2 style={{ margin: '0 0 8px' }}>{name}</h2>
      <div style={{ fontSize: 14, color: '#555' }}>
        <div>זמן הכנה: {prepTime}</div>
        <div>קטגוריה: {category}</div>
      </div>
    </div>
  );
}

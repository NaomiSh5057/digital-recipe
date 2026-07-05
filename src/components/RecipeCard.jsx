import React from 'react';

const cardStyle = {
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

export default function RecipeCard({ name, prepTime, category }) {
  return (
    <div style={cardStyle}>
      <h2 style={titleStyle}>{name}</h2>
      <div style={infoStyle}>
        <div>זמן הכנה: {prepTime}</div>
        <div>קטגוריה: {category}</div>
      </div>
    </div>
  );
}

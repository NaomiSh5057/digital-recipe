import React from 'react';

const filterContainer = {
  display: 'grid',
  gap: 12,
  padding: 18,
  borderRadius: 18,
  background: 'linear-gradient(135deg, #ffffff, #f4f2ff)',
  border: '1px solid rgba(180, 156, 255, 0.35)',
  boxShadow: '0 12px 24px rgba(149, 129, 255, 0.08)',
};

const row = {
  display: 'flex',
  flexWrap: 'wrap',
  gap: 12,
  alignItems: 'center',
};

const label = {
  display: 'flex',
  flexDirection: 'column',
  gap: 6,
  flex: '1 1 180px',
  minWidth: 120,
  fontSize: 14,
  color: '#4c3c86',
};

const input = {
  width: '100%',
  padding: '10px 12px',
  borderRadius: 12,
  border: '1px solid #d6cdff',
  background: '#fff',
  fontSize: 14,
  color: '#332f56',
};

const checkboxRow = {
  display: 'flex',
  alignItems: 'center',
  gap: 8,
  fontSize: 14,
  color: '#4c3c86',
};

export default function RecipeFilter({
  searchText,
  selectedCategory,
  quickOnly,
  categories,
  onSearchChange,
  onCategoryChange,
  onQuickOnlyChange,
}) {
  return (
    <section style={filterContainer}>
      <div style={row}>
        <label style={label}>
          חיפוש מתכונים
          <input
            type="text"
            value={searchText}
            onChange={e => onSearchChange(e.target.value)}
            placeholder="חפש שם או קטגוריה"
            style={input}
          />
        </label>
        <label style={label}>
          קטגוריה
          <select
            value={selectedCategory}
            onChange={e => onCategoryChange(e.target.value)}
            style={input}
          >
            <option value="">הכל</option>
            {categories.map(category => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </label>
      </div>
      <label style={checkboxRow}>
        <input
          type="checkbox"
          checked={quickOnly}
          onChange={e => onQuickOnlyChange(e.target.checked)}
        />
        רק מתכונים מהירים (עד 30 דקות)
      </label>
    </section>
  );
}

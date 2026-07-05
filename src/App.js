import React, { useMemo, useState } from 'react';
import RecipeCard from './components/RecipeCard';
import MyFavorites from './components/MyFavorites';
import RecipeFilter from './components/RecipeFilter';

export default function App() {
  const [recipes] = useState([
    { id: 1, name: 'שקשוקה', prepTime: '25 min', category: 'ארוחת בוקר' },
    { id: 2, name: 'חומוס ביתי', prepTime: '15 min', category: 'מטבלים' },
    { id: 3, name: 'עוף בתנור', prepTime: '90 min', category: 'מנה עיקרית' },
  ]);
  const [favoriteIds, setFavoriteIds] = useState([]);

  const toggleFavorite = recipeId => {
    setFavoriteIds(prev =>
      prev.includes(recipeId)
        ? prev.filter(id => id !== recipeId)
        : [...prev, recipeId]
    );
  };

  const favoriteRecipes = recipes.filter(recipe => favoriteIds.includes(recipe.id));
  const [searchText, setSearchText] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [quickOnly, setQuickOnly] = useState(false);

  const categories = useMemo(
    () => Array.from(new Set(recipes.map(recipe => recipe.category))),
    [recipes]
  );

  const filteredRecipes = useMemo(() => {
    const query = searchText.trim().toLowerCase();
    return recipes.filter(recipe => {
      const matchesText =
        !query ||
        recipe.name.toLowerCase().includes(query) ||
        recipe.category.toLowerCase().includes(query);
      const matchesCategory = !selectedCategory || recipe.category === selectedCategory;
      const prepMinutes = Number(recipe.prepTime.replace(/[^0-9]/g, '')) || 0;
      const matchesQuick = !quickOnly || prepMinutes <= 30;
      return matchesText && matchesCategory && matchesQuick;
    });
  }, [recipes, searchText, selectedCategory, quickOnly]);

  return (
    <div style={{ padding: 20, fontFamily: 'Arial, sans-serif' }}>
      <h1>רשימת מתכונים</h1>

      <RecipeFilter
        searchText={searchText}
        selectedCategory={selectedCategory}
        quickOnly={quickOnly}
        categories={categories}
        onSearchChange={setSearchText}
        onCategoryChange={setSelectedCategory}
        onQuickOnlyChange={setQuickOnly}
      />

      <div style={{ display: 'grid', gap: 12, marginTop: 20, marginBottom: 30 }}>
        {filteredRecipes.map(r => (
          <RecipeCard
            key={r.id}
            {...r}
            isFavorite={favoriteIds.includes(r.id)}
            onToggleFavorite={() => toggleFavorite(r.id)}
          />
        ))}
      </div>

      <MyFavorites favoriteRecipes={favoriteRecipes} onToggleFavorite={toggleFavorite} />
    </div>
  );
}

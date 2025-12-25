import React, { useState } from 'react'
import {
  DrinkItem,
  DrinkCategory,
  CategoryItem,
} from '../../types/drinks.types'
import { RecipeCard } from '../RecipeCard/RecipeCard'
import styles from './RecipeGrid.module.scss'

interface RecipeGridProps {
  recipes: DrinkItem[]
  categories: CategoryItem[]
  onAddToCheck: (recipe: DrinkItem, quantity: number) => void
}

export const RecipeGrid: React.FC<RecipeGridProps> = ({
  recipes,
  categories,
  onAddToCheck,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<DrinkCategory>('all')

  const filteredRecipes =
    selectedCategory === 'all'
      ? recipes
      : recipes.filter((r) => r.category === selectedCategory)

  return (
    <main className={styles.main}>
      <div className={styles.categories}>
        {categories.map((cat) => (
          <button
            key={cat.id}
            className={`${styles.categoryButton} ${
              selectedCategory === cat.id ? styles.categoryActive : ''
            }`}
            onClick={() => setSelectedCategory(cat.id)}
          >
            {cat.name}
          </button>
        ))}
      </div>

      <div className={styles.grid}>
        {filteredRecipes.map((recipe) => (
          <RecipeCard key={recipe.id} recipe={recipe} onAdd={onAddToCheck} />
        ))}
      </div>
    </main>
  )
}

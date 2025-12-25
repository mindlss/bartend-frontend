import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { DrinkItem } from '../../types/drinks.types'
import { QuantityControl } from 'shared/ui/QuantityControl/QuantityControl'
import { formatPrice } from 'utils/formatPrice'
import { recipeImages } from 'shared/ui/img/drinkImages'
import styles from './RecipeCard.module.scss'

interface RecipeCardProps {
  recipe: DrinkItem
  onAdd: (recipe: DrinkItem, quantity: number) => void
}

export const RecipeCard: React.FC<RecipeCardProps> = ({ recipe, onAdd }) => {
  const [quantity, setQuantity] = useState(1)
  const imageSrc = recipeImages[recipe.name] ?? recipeImages['Мохито']

  return (
    <motion.div
      className={styles.card}
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.2 }}
    >
      <div className={styles.content}>
        <div className={styles.imageContainer}>
          <img src={imageSrc} alt={recipe.name} className={styles.icon} />
        </div>

        <div className={styles.info}>
          <h3 className={styles.name}>{recipe.name}</h3>
          <p className={styles.price}>{formatPrice(recipe.price)}</p>
        </div>
      </div>

      <div className={styles.actions}>
        <QuantityControl value={quantity} onChange={setQuantity} size="small" />

        <button
          className={styles.addButton}
          onClick={() => {
            onAdd(recipe, quantity)
            setQuantity(1)
          }}
        >
          Добавить
        </button>
      </div>
    </motion.div>
  )
}

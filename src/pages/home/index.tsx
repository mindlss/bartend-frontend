import { useDrinkCheck } from 'widgets/drinks/hooks/useDrinkCheck'
import { CheckSidebar } from 'widgets/drinks/components/CheckSidebar/CheckSidebar'
import { InventorySidebar } from 'widgets/drinks/components/InventorySidebar/InventorySidebar'
import { RecipeGrid } from 'widgets/drinks/components/RecipeGrid/RecipeGrid'
import { DrinkItem, AlcoholBottle, CategoryItem } from 'widgets/drinks/types/drinks.types'
import styles from './home.module.scss'

export default function HomePage() {
  const { currentCheck, addToCheck, updateQuantity, clearCheck, totalAmount } =
    useDrinkCheck()

  const alcoholBottles: AlcoholBottle[] = [
    { id: '1', name: 'Водка', currentAmount: 750, maxAmount: 1000 },
    { id: '2', name: 'Виски', currentAmount: 300, maxAmount: 700 },
  ]

  const recipes: DrinkItem[] = [
    { id: '1', name: 'Мохито', price: 350, category: 'cocktails' },
    { id: '2', name: 'Маргарита', price: 400, category: 'cocktails' },
    { id: '3', name: 'Виски-Кола', price: 300, category: 'long' },
    { id: '4', name: 'Текила Санрайз', price: 380, category: 'long' },
  ]

  const categories: CategoryItem[] = [
    { id: 'all', name: 'Все' },
    { id: 'cocktails', name: 'Коктейли' },
    { id: 'long', name: 'Лонг дринки' },
    { id: 'shots', name: 'Шоты' },
  ]

  const handleContinue = () => {
    console.log('Continue with order:', currentCheck)
  }

  return (
    <div className={styles.container}>
      <CheckSidebar
        items={currentCheck}
        totalAmount={totalAmount}
        onUpdateQuantity={updateQuantity}
        onClear={clearCheck}
        onContinue={handleContinue}
      />

      <RecipeGrid
        recipes={recipes}
        categories={categories}
        onAddToCheck={addToCheck}
      />

      <InventorySidebar bottles={alcoholBottles} />
    </div>
  )
}

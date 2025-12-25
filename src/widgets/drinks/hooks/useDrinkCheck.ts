import { useState } from 'react'
import { DrinkItem, CheckItem } from '../types/drinks.types'
import { useToast } from 'utils/useToast'

export function useDrinkCheck() {
  const { addToast } = useToast()
  const [currentCheck, setCurrentCheck] = useState<CheckItem[]>([])

  const addToCheck = (drink: DrinkItem, quantity: number = 1) => {
    const existingItemIndex = currentCheck.findIndex(
      (item) => item.id === drink.id
    )

    if (existingItemIndex !== -1) {
      const updatedCheck = [...currentCheck]
      updatedCheck[existingItemIndex].quantity += quantity
      setCurrentCheck(updatedCheck)
    } else {
      setCurrentCheck([...currentCheck, { ...drink, quantity }])
    }

    addToast({
      message: `«${drink.name}» ${quantity > 1 ? `(x${quantity})` : ''} добавлен в чек`,
      type: 'success',
      duration: 2000,
    })
  }

  const updateQuantity = (itemId: string, newQuantity: number) => {
    const item = currentCheck.find((i) => i.id === itemId)

    if (!item) return

    if (newQuantity <= 0) {
      setCurrentCheck(currentCheck.filter((i) => i.id !== itemId))

      addToast({
        message: `«${item.name}» удалён из чека`,
        type: 'warning',
        duration: 2000,
      })
    } else {
      setCurrentCheck(
        currentCheck.map((i) =>
          i.id === itemId ? { ...i, quantity: newQuantity } : i
        )
      )
    }
  }

  const clearCheck = () => {
    if (currentCheck.length === 0) return

    setCurrentCheck([])

    addToast({
      message: 'Чек очищен',
      type: 'error',
      duration: 2000,
    })
  }

  const totalAmount = currentCheck.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  )

  return {
    currentCheck,
    addToCheck,
    updateQuantity,
    clearCheck,
    totalAmount,
  }
}

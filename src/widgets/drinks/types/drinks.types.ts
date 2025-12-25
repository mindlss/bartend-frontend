export interface DrinkItem {
  id: string
  name: string
  price: number
  category: string
}

export interface CheckItem extends DrinkItem {
  quantity: number
}

export interface AlcoholBottle {
  id: string
  name: string
  currentAmount: number
  maxAmount: number
}

export type DrinkCategory = 'all' | 'cocktails' | 'long' | 'shots'

export interface CategoryItem {
  id: DrinkCategory
  name: string
}

import VodkaImg from './drinks/vodka.png'
import WhiskeyImg from './drinks/whiskey.png'

import MojitoImg from './drinks/mojito.png'
import MargaritaImg from './drinks/margarita.png'
import WhiskeyColaImg from './drinks/whiskey-cola.png'
import TequilaSunriseImg from './drinks/tequila-sunrise.png'

export const alcoholImages: Record<string, string> = {
  Водка: VodkaImg,
  Виски: WhiskeyImg,
}

export const recipeImages: Record<string, string> = {
  Мохито: MojitoImg,
  Маргарита: MargaritaImg,
  'Виски-Кола': WhiskeyColaImg,
  'Текила Санрайз': TequilaSunriseImg,
}

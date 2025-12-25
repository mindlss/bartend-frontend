import React from 'react'
import { AlcoholBottle } from '../../types/drinks.types'
import { alcoholImages } from 'shared/ui/img/drinkImages'
import styles from './InventorySidebar.module.scss'

interface InventorySidebarProps {
  bottles: AlcoholBottle[]
}

export const InventorySidebar: React.FC<InventorySidebarProps> = ({
  bottles,
}) => {
  return (
    <aside className={styles.sidebar}>
      <h2 className={styles.title}>Остатки</h2>

      <div className={styles.container}>
        {bottles.map((bottle) => {
          const percentage = (bottle.currentAmount / bottle.maxAmount) * 100
          const imageSrc = alcoholImages[bottle.name] ?? alcoholImages['Водка']

          return (
            <div key={bottle.id} className={styles.card}>
              <div className={styles.imageWrapper}>
                <img src={imageSrc} alt={bottle.name} className={styles.icon} />
              </div>

              <div className={styles.content}>
                <div className={styles.details}>
                  <h3 className={styles.name}>{bottle.name}</h3>
                  <p className={styles.amount}>
                    {bottle.currentAmount} / {bottle.maxAmount} мл
                  </p>
                </div>

                <div className={styles.progressContainer}>
                  <div
                    className={styles.progressBar}
                    style={{
                      width: `${percentage}%`,
                      backgroundColor:
                        percentage > 50
                          ? '#1AB6A9'
                          : percentage > 20
                            ? '#F5A623'
                            : '#E74C3C',
                    }}
                  />
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </aside>
  )
}

import React from 'react'
import { CheckItem } from '../../types/drinks.types'
import { Button } from 'shared/ui/Button/Button'
import { QuantityControl } from 'shared/ui/QuantityControl/QuantityControl'
import { formatPrice } from 'utils/formatPrice'
import styles from './CheckSidebar.module.scss'

interface CheckSidebarProps {
  items: CheckItem[]
  totalAmount: number
  onUpdateQuantity: (itemId: string, quantity: number) => void
  onClear: () => void
  onContinue: () => void
}

export const CheckSidebar: React.FC<CheckSidebarProps> = ({
  items,
  totalAmount,
  onUpdateQuantity,
  onClear,
  onContinue,
}) => {
  return (
    <aside className={styles.sidebar}>
      <h2 className={styles.title}>Текущий чек</h2>

      <div className={styles.content}>
        {items.length === 0 ? (
          <p className={styles.empty}>Чек пуст</p>
        ) : (
          <div className={styles.items}>
            {items.map((item) => (
              <div key={item.id} className={styles.item}>
                <div className={styles.itemHeader}>
                  <span className={styles.itemName}>{item.name}</span>
                  <button
                    className={styles.removeButton}
                    onClick={() => onUpdateQuantity(item.id, 0)}
                    aria-label="Удалить позицию"
                  >
                    ×
                  </button>
                </div>

                <div className={styles.itemFooter}>
                  <span className={styles.itemPrice}>
                    {formatPrice(item.price * item.quantity)}
                  </span>

                  <QuantityControl
                    value={item.quantity}
                    onChange={(qty) => onUpdateQuantity(item.id, qty)}
                    min={1}
                    size="medium"
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className={styles.footer}>
        <div className={styles.total}>
          <span className={styles.totalLabel}>Итого:</span>
          <span className={styles.totalAmount}>{formatPrice(totalAmount)}</span>
        </div>

        <div className={styles.buttons}>
          <Button
            variant="primary"
            disabled={items.length === 0}
            onClick={onContinue}
          >
            Продолжить
          </Button>
          <Button
            variant="secondary"
            disabled={items.length === 0}
            onClick={onClear}
          >
            Отменить
          </Button>
        </div>
      </div>
    </aside>
  )
}

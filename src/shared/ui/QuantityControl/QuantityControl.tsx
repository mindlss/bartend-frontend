import React from 'react'
import styles from './QuantityControl.module.scss'

interface QuantityControlProps {
  value: number
  onChange: (value: number) => void
  min?: number
  size?: 'small' | 'medium'
}

export const QuantityControl: React.FC<QuantityControlProps> = ({
  value,
  onChange,
  min = 1,
  size = 'medium',
}) => {
  return (
    <div className={`${styles.controls} ${styles[size]}`}>
      <button
        className={styles.button}
        onClick={() => onChange(Math.max(min, value - 1))}
      >
        −
      </button>
      <span className={styles.value}>{value}</span>
      <button className={styles.button} onClick={() => onChange(value + 1)}>
        +
      </button>
    </div>
  )
}

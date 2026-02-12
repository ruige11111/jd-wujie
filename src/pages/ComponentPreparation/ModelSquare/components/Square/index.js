import React from 'react'
import styles from './index.less'
import SquareFilter from '../SquareFilter'
import SquareList from '../SquareList'

const Square = () => {
  return (
    <div className={styles.squareContent}>
      <SquareFilter />
      <SquareList />
    </div>
  )
}

export default Square

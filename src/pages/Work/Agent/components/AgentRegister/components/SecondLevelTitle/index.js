import React from 'react'
import { Divider } from 'antd'
import styles from './index.less'

const SecondLevelTitle = ({ text, icon, style, id }) => {
  return (
    <div id={id} className={styles.secondLevel} style={style}>
      <p className={styles.title}>{text}</p>
      <Divider className={styles.line} />
    </div>
  )
}

export default SecondLevelTitle

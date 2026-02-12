import React from 'react'
import { Layout } from 'antd'
import styles from './index.less'
const { Footer: AntFooter } = Layout

const Footer = () => {
  return (
    <AntFooter className={styles.footer}>
      <div className={styles.container}>footer</div>
    </AntFooter>
  )
}

export default Footer

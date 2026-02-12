import React from 'react'
import { Divider } from 'antd'
import { QuestionCircleOutlined } from '@ant-design/icons'
import styles from './index.less'

const SecondLevelTitle = ({ text, icon, style }) => {
  return (
    <div className={styles.secondLevel}>
      <p className={styles.title} style={style}>
        {text}{' '}
        {icon ? (
          <QuestionCircleOutlined
            style={{ color: '#5D5D5F', fontSize: 13, verticalAlign: 'baseline' }}
          />
        ) : (
          ''
        )}
      </p>
      <Divider className={styles.line} />
    </div>
  )
}

export default SecondLevelTitle

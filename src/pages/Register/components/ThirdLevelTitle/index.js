import React from 'react'
import { Divider, Tooltip } from 'antd'
import { QuestionCircleOutlined } from '@ant-design/icons'
import styles from './index.less'

const ThirdLevelTitle = ({ text, tipText, icon }) => {
  return (
    <div className={styles.thirdLevel}>
      <p className={styles.title}>
        {text}{' '}
        {icon ? (
          <Tooltip placement="right" title={tipText}>
            <QuestionCircleOutlined className={styles.thirdIcon} />
          </Tooltip>
        ) : (
          ''
        )}
      </p>
    </div>
  )
}

export default ThirdLevelTitle

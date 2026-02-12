import React, { useState, useRef } from 'react'
// import { Tabs } from 'antd'
import { Tabs, Button } from '@jd/jdesign-react'
import { PlusOutlined } from '@jd/jdesign-icons-react'
import { squareTabItems } from '@/config/common'
import styles from './index.less'
import total from '@/less/index.less'
import Square from './components/Square'
import Model from './components/Model'
import { useAtom } from 'jotai'
import { modelNameAtom } from '@/store/modelSquare.js'

const ModelSquare = () => {
  const [currentPage, setCurrentPage] = useState('square');
  const myModelRef = useRef(null);
  const [, setModelName] = useAtom(modelNameAtom); 

  const handleTabChange = (activeKey) => {
    // 当离开模型广场页面时，清除搜索关键词
    if (activeKey !== 'square' && currentPage === 'square') {
      setModelName('')
    }
    setCurrentPage(activeKey)
  }

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'square':
        return <Square />
      case 'myModel':
        return <Model ref={myModelRef} />
      case 'myVoucher':
        return <></>
      default:
        return <Square />
    }
  }

  const handleOpenNew = () => {
    myModelRef.current?.handleNewModelAbility();
  }

  return (
    <div className={`${styles.modelSquare} ${total.work}`}>
      <div className={`${total.workTitle} ${styles.header}`}>
        <div className={styles.titleLeft}>模型</div>
        {currentPage === 'myModel' && (<Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={handleOpenNew}
        >
          创建模型
        </Button>)}
      </div>
      {/* <Tabs
        defaultActiveKey="square"
        size="small"
        items={squareTabItems}
        onChange={handleTabChange}
      /> */}
      <Tabs
        defaultActiveKey="square"
        
        type="card"
        items={squareTabItems}
        onChange={handleTabChange}
      />
      {renderCurrentPage()}
    </div>
  )
}

export default ModelSquare

import React, { useState, useEffect } from 'react'
import { Input, Button } from '@jd/jdesign-react'
import { SearchOutlined } from '@ant-design/icons'
import { useAtom } from 'jotai'
import {
  categoryAtom,
  usagesAtom,
  modelNameAtom,
  classificationsAtom,
} from '@/store/modelSquare.js'
import classNames from 'classnames';
import styles from '../Square/index.less'
import { devModelsClassification } from '@/api/componentPreparation'
import { ReactComponent as ActiveIcon } from '@/assets/work-home/active.svg'

const typeObj = {
  label: '全部',
  value: 'all',
}

const usageObj = {
  label: '全部',
  value: 'all',
}

const SquareFilter = () => {
  const [category, setCategory] = useAtom(categoryAtom)
  const [usages, setUsages] = useAtom(usagesAtom)
  const [modelName, setModelName] = useAtom(modelNameAtom)
  const [classifications, setClassifications] = useAtom(classificationsAtom)
  const [usageList, setUsageList] = useState([])
  const [name, setName] = useState('')

  useEffect(() => {
    getModels()

    return () => {
      setCategory('all')
      setUsages('all')
      setModelName('');
      setName('');
    }
  }, [])

  const getModels = async () => {
    try {
      const res = await devModelsClassification()
      if (res && res.length) {
        const concatAry = res.map((item) => {
          const newChildren = [usageObj, ...item.children]
          return {
            ...item,
            children: newChildren,
          }
        })
        const nextTypeObj = {
          ...typeObj,
          children: [...new Set([...concatAry[0].children, ...concatAry[1].children])],
        }
        const next = [nextTypeObj, ...concatAry]
        setClassifications(next)
        setUsageList(next[0]?.children || [])
      } else {
        setClassifications([])
        setUsageList([])
      }
    } catch (error) {
      console.log(error)
      setClassifications([])
      setUsageList([])
    }
  }

  const handleCategoryChange = (value) => {
    setCategory(value)
    setUsages('all')
    setUsageList(classifications.find((item) => item.value === value)?.children || [])
  }

  const handleChange = (value) => {
    setName(value)
  }

  const handleSearch = (value) => {
    setModelName(value)
  }

  return (
    // <Card className={styles.filter}>
    <div className={styles.filter}>
      {/* 搜索框 */}


      {/* 模型类型 */}
      <div className={styles.btns}>
        {/* <div className={styles.btnsTit}>模型类型</div> */}
        <div className={styles.btnTop}>
          <div className={styles.btnsTitList}>
            {classifications?.map((type) => (
              <Button
                key={type.value}
                type={category === type.value ? 'primary' : 'default'}
                onClick={() => handleCategoryChange(type.value)}
                style={{
                  backgroundColor: category === type.value ? '#FFFFFF' : '#f7f7f7',
                  color: category === type.value ? '#262626' : '#595959',
                  fontWeight: category === type.value ? '600' : '400',
                  border: 'none',
                  height: '28px'
                }}
              >
                {type.label}
              </Button>
            ))}
          </div>
          <div className={styles.search}>
            <Input
              allowClear
              placeholder="搜索模型"
              prefix={<SearchOutlined />}
              style={{ width: '282px' }}
              value={name}
              onChange={(e) => handleChange(e.target.value)}
              onPressEnter={(e) => {
                handleSearch(e.target.value)
              }}
              onBlur={(e) => {
                handleSearch(e.target.value)
              }}
            />
          </div>
        </div>
      </div>

      {/* 模型分类 */}
      <div className={styles.category}>
        <div className={styles.btnsTit}>
          {category === 'basicGeneral' ? '厂商分类' : '模型分类'}
        </div>
        <div className={styles.tabs}>
          {usageList?.map((category) => (
            <div onClick={() => setUsages(category.value)} key={category.value} className={classNames([styles.tabsItem, { [styles.active]: usages === category.value }])}>
              <span>{category.label}</span>
              <ActiveIcon />
            </div>
          ))}
        </div>
      </div>
    </div >
    // </Card>
  )
}

export default SquareFilter

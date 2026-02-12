import React, { useState, useEffect, useCallback } from 'react'
import { ScheduleOutlined, UnorderedListOutlined, WindowsOutlined } from '@ant-design/icons'
import classNames from 'classnames'
import { useAtom } from 'jotai'
import { catListAtom, catCurIndexAtom } from '@/store/home.js'
import { getCatServerSum } from '@/api/home'
import css from './index.less'

const Filter = (props) => {
  const { onFilter } = props
  const [catListStore, setCatListStore] = useAtom(catListAtom)
  const [catCurIndexStore, setCatCurIndexStore] = useAtom(catCurIndexAtom)

  const fetchCatServerSum = useCallback(async () => {
    try {
      const res = await getCatServerSum()
      const list = res || []
      list.unshift({
        catName: '全部',
        id: 0,
      })
      setCatListStore(list)
    } catch (error) {
      console.error(error)
    }
  }, [])

  useEffect(() => {
    fetchCatServerSum()
  }, [])

  return (
    <div className={css['filter-wrapper']}>
      <div className={css['filter-wrapper-con']}>
        <h3 className={css['filter-wrapper-tit']}>分类</h3>
        <div className={css['filter-wrapper-items']}>
          {(catListStore || []).map((item, index) => {
            return (
              <div
                key={index}
                onClick={() => {
                  setCatCurIndexStore(item.id)
                  onFilter(item.id)
                }}
                className={classNames(
                  css['item'],
                  item.hasBorder ? css['button'] : '',
                  item.id === catCurIndexStore ? css['active'] : '',
                )}
              >
                {/* {item.icon
									? <img
										className={css['icon']}
										src={item?.icon} />
									: <WindowsOutlined />} */}
                <span className={css['name']}>{item.catName}</span>
                {/* <span className={css['total']}>
									{item.serverCount}
								</span> */}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default React.memo(Filter)

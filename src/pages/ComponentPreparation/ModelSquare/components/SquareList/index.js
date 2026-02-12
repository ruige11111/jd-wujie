import React, { useState, useEffect, useCallback } from 'react'
import { Empty, Tooltip, message, Space, Col, Row, Button } from '@jd/jdesign-react'
import { ProEmpty } from '@jd/jdesign-react-pro'
import { UserGroupOutlined } from '@jd/jdesign-icons-react'
import styles from '../Square/index.less'
import Loading from '@/components/Loading'
import { devModelsQuery } from '@/api/componentPreparation'
import { useAtom } from 'jotai'
import classNames from 'classnames'
import ConditionalTooltip from '@/components/ConditionalTooltip'
import {
  categoryAtom,
  usagesAtom,
  modelNameAtom,
  classificationsAtom,
} from '@/store/modelSquare.js'
import squareImg from '@/assets/square.png'
const SquareList = () => {
  const [list, setList] = useState([])
  const [loading, setLoading] = useState(true)
  const [curPage, setCurPage] = useState(1)
  const [pageSize, setPageSize] = useState(9999)
  const [totalPage, setTotalPage] = useState(0)
  const [category] = useAtom(categoryAtom)
  const [usages] = useAtom(usagesAtom)
  const [modelName] = useAtom(modelNameAtom)
  const [classifications] = useAtom(classificationsAtom)
  const strSplit = useCallback(
    (str) => {
      if (!str) return []
      const ary = str.includes(',') ? str.split(',') : [str]
      const allUsage = classifications[0]?.children
      const newUsage = ary.map((item) => {
        const next = allUsage?.find((it) => it.value === item)
        return next?.label
      })
      return newUsage
    },
    [classifications],
  )
  const handleJumpLink = (url) => {
    if (url) {
      window.open(url, '_blank', 'noopener,noreferrer')
    } else {
      message.success('暂无跳转链接,敬请期待')
    }
  }
  const getDevModelsQuery = async (data) => {
    try {
      const res = await devModelsQuery({
        ...data,
      })
      if (res) {
        setList(res?.content || [])
        setTotalPage(res?.totalElements || 0)
      } else {
        setList([])
        setTotalPage(0)
      }
    } catch (error) {
      console.log(error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (category && usages) {
      const params = {
        page: curPage,
        pageSize: pageSize,
      }
      if (category !== 'all') params.category = category
      if (usages !== 'all') params.usages = usages
      if (modelName) params.modelName = modelName
      getDevModelsQuery(params)
    }
  }, [category, usages, modelName])

  const handleOpenUserGroup = () => {
    window.open('timline://chat/?topin=10223380655&type=2', '_blank')
  }

  return (
    <div className={styles['page-wrapper']}>
      <div
        className={classNames(styles['list-wrapper'], list.length === 0 ? styles.itemEmpty : '')}
      >
        {list.map((item, index) => {
          return (
            <div
              key={item.id || index}
              className={styles['item']}
              onClick={() => handleJumpLink(item.url)}
            >
              {/* 头部区域 */}
              {item.category && item.category.toString().trim() === 'basicGeneral' ? (
                <div className={styles['item-header']}>
                  <div className={styles['item-header-logo']}>
                    <img
                      src={item.logoUrl ? item.logoUrl : squareImg}
                      alt={item.modelName || '模型图标'}
                    />
                  </div>
                </div>
              ) : (
                <div className={styles['item-headerModel']}>
                  <img
                    src={item.logoUrl ? item.logoUrl : squareImg}
                    alt={item.modelName || '模型图标'}
                  />
                </div>
              )}

              <div className={styles['item-content']}>
                {/* <Tooltip title={item.modelName} size="small" placement="bottom">
                  <div className={styles.itemName}>{item.modelName}</div>
                </Tooltip> */}
                <ConditionalTooltip
                  text={item.modelName}
                  className={styles.itemName}
                  tooltipPlacement="bottom"
                />
                <div className={styles['item-content-info']}>
                  {/* 协议标签区域 */}
                  {/* {category} */}
                  <div className={styles.section}>
                    <ConditionalTooltip
                      tags={strSplit(item.usages)}
                      tagClassName={styles.tag}
                      tooltipPlacement="bottom"
                      maxTags={2}
                    />
                  </div>
                  {/* <Tooltip title={item.description} size="small" placement="top">
                    <div className={styles.desc}>{item.description}</div>
                  </Tooltip> */}
                  <ConditionalTooltip
                    text={item.description}
                    className={styles.desc}
                    tooltipPlacement="top"
                  />
                  <div className={styles.Divider}></div>
                  <div>
                    {item.billing && item.billing !== '' ? (
                      // <Tooltip title={item.billing} size="small" placement="bottom">
                      //   <div className={styles.price}> {item.billing} </div>
                      // </Tooltip>
                      <ConditionalTooltip
                        text={item.billing}
                        className={styles.price}
                        tooltipPlacement="bottom"
                      />
                    ) : (
                      <div className={styles.free}>免费</div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>
      {list.length === 0 && !loading ? (
        <div className={styles.noData}>
          {/* <ProEmpty description="暂无数据" /> */}
          <ProEmpty description="" className={styles['plaza-empty']}>
            <p className={styles['plaza-empty-title']}>暂无数据</p>
            {/* <p className={styles['plaza-empty-desc']}>如果您有相关需求，欢迎加入用户群反馈</p>
            <Button
              ghost
              icon={<UserGroupOutlined />}
              onClick={handleOpenUserGroup}
            >
              加入用户群
            </Button> */}
          </ProEmpty>
        </div>
      ) : null}

      <Loading loading={loading} />
    </div>
  )
}

export default SquareList

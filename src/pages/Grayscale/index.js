import React, { useEffect, useMemo, useState, useCallback, startTransition } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button, Input, Table, Modal, Tooltip, message } from '@jd/jdesign-react'
import { ProEmpty } from '@jd/jdesign-react-pro'
import { ProductOutlined, SearchOutlined } from '@ant-design/icons'
import { PlusOutlined } from '@jd/jdesign-icons-react'
import dayjs from 'dayjs'
import { useAtom } from 'jotai'
import { selectedSpaceAtom, spaceListAtom } from '@/store/common'
import { setUserLatestSpace } from '@/api/common'

import useAntdTable from '@/hooks/useAntdTable'

import { grayStrategyPage, grayDeleteStrategy, grayTemplateList } from '@/api/grayscale'
import Create from './Create'
import { CopyButton } from '@jd/mcp-ui-components'

import css from './index.less'
import classNames from 'classnames'

const Grayscale = ({ children }) => {
  const [selectedSpace, setSelectedSpace] = useAtom(selectedSpaceAtom)
  const [spaceList] = useAtom(spaceListAtom)
  const [strategyName, setStrategyName] = useState('')
  const [show, setShow] = useState(false)
  const [current, setCurrent] = useState(null)
  const [isEdit, setIsEdit] = useState(false)
  const [productLine, setProductLine] = useState([])
  const [curProductLine, setCurProductLine] = useState(null)
  const navigate = useNavigate()


  useEffect(() => {
    if (!selectedSpace && spaceList.length > 0) {
      setSelectedSpace(spaceList[0])
    }
  }, [spaceList])

  useEffect(() => {
    if (selectedSpace?.id) {
      submit({
        spaceId: selectedSpace?.id,
        page: 1,
        pageSize: 20,
      })
    }
  }, [selectedSpace])

  const {
    tableProps,
    search: { submit },
  } = useAntdTable(
    async ({ current, pageSize }, formData) => {
      if (!selectedSpace?.id) {
        return {
          list: [],
          total: 0,
          pageSize,
          current: 1,
        }
      }
      const res = await grayStrategyPage({
        spaceId: selectedSpace?.id,
        pageSize,
        page: current,
        ...formData,
      })

      return {
        list: res?.content || [],
        total: res.totalElements,
        pageSize,
        current: res.page,
      }
    },
    { manual: true },
  )

  const grayTemplateListFn = useCallback(async () => {
    try {
      const res = await grayTemplateList()
      setProductLine(res || [])
    } catch (error) {
      console.error(error)
    }
  }, [])

  useEffect(() => {
    grayTemplateListFn()
  }, [])
  const handleNavigateHome = useCallback(() => {
    startTransition(() => {
      navigate('/work/home')
    })
  }, [navigate])

  const columns = useMemo(() => {
    return [
      {
        title: '策略ID',
        fixed: 'left',
        dataIndex: 'strategyUuid',
        width: 300,
        render: (val) => {
          return (
            <>
              <span style={{ marginRight: 6 }}>{val}</span>
              <CopyButton content={val} />
            </>
          )
        },
      },
      {
        title: '策略名称',
        width: 200,
        dataIndex: 'strategyName',
        ellipsis: true,
        render: (value, row) => {
          if (value) {
            return (
              <Tooltip title={value} placement="topLeft">
                <span>{value}</span>
              </Tooltip>
            )
          } else {
            return '未设置个性配置'
          }
        },
      },
      {
        title: '策略说明',
        width: 200,
        dataIndex: 'strategyDesc',
        ellipsis: true,
        render: (value, row) => {
          if (value) {
            return (
              <Tooltip title={value} placement="topLeft">
                <span>{value}</span>
              </Tooltip>
            )
          } else {
            return '未设置个性配置'
          }
        },
      },
      {
        title: '状态',
        dataIndex: 'grayStatus',
        width: 80,
        render: (value, record) => {
          if (dayjs(record.fromTime).valueOf() > dayjs().valueOf()) {
            return '未开始'
          }
          if (dayjs(record.toTime).valueOf() < dayjs().valueOf()) {
            return '已结束'
          }
          return <span style={{ color: 'rgb(23, 185, 120)' }}>进行中</span>
        },
      },
      {
        title: '策略周期',
        dataIndex: 'fromTime',
        width: 300,
        render: (value, record) => {
          return `${record.fromTime}-${record.toTime}`
        },
      },
      {
        title: '创建人',
        dataIndex: 'creator',
        width: 120,
      },
      {
        title: '操作',
        key: 'operate',
        width: 200,
        fixed: 'right',
        render: (val, row) => {
          return (
            <div className={css.operate}>
              <Button
                onClick={() => {
                  setCurrent(row)
                  setShow(true)
                  setIsEdit(false)
                }}
                type="link"
              >
                查看
              </Button>
              <Button
                onClick={() => {
                  setCurrent(row)
                  setShow(true)
                  setIsEdit(true)
                }}
                type="link"
              >
                编辑
              </Button>
              <Button
                onClick={() =>
                  Modal.confirm({
                    title: '提示',
                    content: `确定要删除灰度策略 ${row.strategyName} 吗？`,
                    onOk: async () => {
                      try {
                        const data = await grayDeleteStrategy({
                          id: row.id,
                        })
                        if (data) {
                          message.success('删除成功')
                          submit({
                            spaceId: selectedSpace.id,
                            page: 1,
                            pageSize: 20,
                            strategyName,
                          })
                        }
                      } catch (error) {
                        console.error(error)
                      }
                    },
                  })
                }
                type="link"
              >
                删除
              </Button>
            </div>
          )
        },
      },
    ]
  }, [selectedSpace?.id])

  return (
    <div className={css.grayWrapper}>
      <div className={css.header}>
        <div className={css.title}>
          通过配置灰度发布策略，您可以控制新特性在不同用户群体中的逐步上线过程。 <br />
          请在此选择灰度模版，或配置您业务场景专属的、新的灰度策略及其对应规则组，每个规则组可包含多个选择条件及流量分配比例。
        </div>
        <div className={css.btn}>
          {/* <Button
            type="primary"
            style={{marginRight:5}}
            onClick={handleNavigateHome}
          >
            返回首页
          </Button> */}
          <Button
            type="primary"
            className={css.titleRight}
            onClick={() => {
              setShow(true)
              setCurProductLine(null)
            }}
            icon={<PlusOutlined />}
          >
            创建灰度策略
          </Button>
        </div>
      </div>
      <div className={css.productLineWrapper}>
        <h3>灰度策略产品线</h3>
        <div
          style={
            !productLine.length
              ? {
                  gridTemplateColumns: 'none',
                }
              : {}
          }
          className={classNames(css.productLine)}
        >
          {productLine.length ? (
            productLine.map((item, index) => (
              <div className={css.item} key={index}>
                <div className={css.info}>
                  <span>
                    <ProductOutlined />
                  </span>
                  <div>
                    <h3>{item.tmpName}</h3>
                    <p>{item.tmpDes}</p>
                  </div>
                </div>
                <div
                  onClick={() => {
                    setShow(true)
                    setCurProductLine(item)
                  }}
                  className={css.click}
                >
                  选择此产品线
                </div>
              </div>
            ))
          ) : (
            <div className={css.empty}>
              {/* <Empty /> */}
              <ProEmpty description="暂无数据" />
            </div>
          )}
        </div>
      </div>
      <div className={css.table}>
        <div className={css.title}>
          <h3>我的灰度策略</h3>
          <div>
            {/* <Select
              style={{ marginRight: 10, width: 200 }}
              onChange={(value) => {
                const selectedSpaceItem = spaceList.find((item) => item.id === value)
                if (selectedSpaceItem) {
                  setSelectedSpace(selectedSpaceItem)
                  setUserLatestSpace({ spaceId: value })
                  submit({
                    spaceId: value,
                    page: 1,
                    pageSize: 20,
                    strategyName,
                  })
                }
              }}
              value={selectedSpace?.id}
              placeholder="请选择空间"
              fieldNames={{
                label: 'name',
                value: 'id',
              }}
              options={spaceList}
            /> */}
            <Input
              placeholder="请输入策略名进行搜索"
              allowClear
              prefix={<SearchOutlined />}
              style={{ width: 300 }}
              onPressEnter={(e) => {
                const value = e.target.value
                setStrategyName(value)
                submit({
                  spaceId: selectedSpace?.id,
                  page: 1,
                  pageSize: 20,
                  strategyName: value,
                })
              }}
              onBlur={(e) => {
                const value = e.target.value
                setStrategyName(value)
                submit({
                  spaceId: selectedSpace?.id,
                  page: 1,
                  pageSize: 20,
                  strategyName: value,
                })
              }}
            />
          </div>
        </div>
        <Table
          rowKey="id"
          columns={columns}
          {...{
            ...tableProps,
            pagination: {
              ...tableProps.pagination,
            },
          }}
          size="small"
          scroll={{ x: 1300 }}
        />
      </div>
      <Create
        isEdit={isEdit}
        fetchList={() => {
          submit({
            spaceId: selectedSpace?.id,
            page: 1,
            pageSize: 20,
            strategyName,
          })
        }}
        info={current}
        show={show}
        curProductLine={curProductLine}
        onCloseFn={() => {
          setCurrent(null)
        }}
        setShow={setShow}
      />
    </div>
  )
}

export default React.memo(Grayscale)

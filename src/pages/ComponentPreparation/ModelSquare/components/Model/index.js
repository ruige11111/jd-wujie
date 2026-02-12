import React, { useState, useMemo, useEffect, useCallback, useRef, forwardRef, useImperativeHandle } from 'react'
import { Button, Tooltip, Cascader, Table, Modal, message } from '@jd/jdesign-react'
import styles from './index.less'
import useAntdTable from '@/hooks/useAntdTable'
import { UserInfoPopover } from '@jd/mcp-ui-components'
import dayjs from 'dayjs'
import CreateModelDrawer from '../CreateModel'
import {
  devModelsQuerySelf,
  devModelsSelfSave,
  devModelsSelfSaveOrModify,
  devModelsClassification,
  devModelsSelfDelete,
} from '@/api/componentPreparation'
import { getUserInfo } from '@/api/common.js'
import { useAtom } from 'jotai'
import { selectedSpaceAtom } from '@/store/common.js'
import { categoryListAtom } from '@/store/modelSquare'
import ModelIcon from '@/assets/modelIcon.svg'

const PAGE_SIZE = 20
const params = {
  pageSize: PAGE_SIZE,
  page: 1,
}

const getTips = (str1, str2) => {
  return str1 + '：' + str2;
}

const MyModel = forwardRef((_, ref) => {
  const [curData, setCurData] = useState({})
  const [selectedSpace] = useAtom(selectedSpaceAtom)
  const [categoryList, setCategoryList] = useAtom(categoryListAtom)
  const createModelDrawerRef = useRef(null)

  useEffect(() => {
    fetchPortalAbilityClassify()
  }, [])

  const fetchPortalAbilityClassify = useCallback(async () => {
    try {
      const res = await devModelsClassification()
      setCategoryList(res || [])
    } catch (error) {
      console.error(error)
      setCategoryList([])
    }
  }, [])

  useImperativeHandle(ref, () => ({
    handleNewModelAbility,
  }))

  const columns = useMemo(() => {
    return [
      {
        title: '模型名称',
        dataIndex: 'modelName',
        key: 'modelName',
        width: 300,
        fixed: 'left',
        ellipsis: true,
        render: (val, row) => {
          return (
            <div className={styles.modelInfo}>
              <img src={ModelIcon} alt="" />
              <div className={styles.ellipsis}>
                <Tooltip title={getTips(val, row.description)} placement="topLeft">
                  <div className={styles.tit}>
                    <span className="text">{val}</span>
                  </div>
                  <div className={styles.desc}>{row.description}</div>
                </Tooltip>
              </div>
            </div>
          )
        },
      },
      {
        title: '模型分类',
        dataIndex: 'category',
        key: 'category',
        width: 250,
        ellipsis: true,
        render: (val, row) => {
          return (
            <Cascader value={val} options={categoryList} disabled placeholder="请选择模型分类" />
          )
        },
      },
      {
        title: '部署地址',
        dataIndex: 'url',
        key: 'url',
        render: (text) => (
          <a href={text} target="_blank" rel="noreferrer">
            <Tooltip title={text}>
              <span className="text-overflow">{text}</span>
            </Tooltip>
          </a>
        ),
        width: 120,
        ellipsis: true,
      },
      {
        title: '创建人',
        dataIndex: 'creator',
        key: 'creator',
        width: 100,
        render: (value, row) => {
          if (!row.userInfoCreator) {
            return value
          }
          return <UserInfoPopover info={row.userInfoCreator} />
        },
      },
      {
        title: '创建时间',
        dataIndex: 'createTime',
        key: 'createTime',
        width: 180,
        render: (createTime) => dayjs(createTime).format('YYYY-MM-DD HH:mm:ss'),
      },
      {
        title: '修改人',
        dataIndex: 'modifier',
        key: 'modifier',
        width: 100,
        render: (value, row) => {
          if (!row.userInfoModifier) {
            return value
          }
          return <UserInfoPopover info={row.userInfoModifier} />
        },
      },
      {
        title: '修改时间',
        dataIndex: 'modifyTime',
        key: 'modifyTime',
        width: 180,
        render: (modifyTime) => {
          if (modifyTime) {
            return dayjs(modifyTime).format('YYYY-MM-DD HH:mm:ss')
          }
          return '-'
        },
      },
      {
        title: '操作',
        key: 'action',
        fixed: 'right',
        width: 100,
        render: (_, record) => (
          <div className={styles.operate}>
            <Button type="link" onClick={() => onEdit(record)}>
              编辑
            </Button>
            <Button type="link" onClick={() => onDelete(record)}>
              删除
            </Button>
          </div>
        ),
      },
    ]
  }, [categoryList])

  const {
    tableProps,
    search: { submit },
  } = useAntdTable(async ({ current, pageSize }, formData) => {
    const res = await devModelsQuerySelf({
      pageSize: PAGE_SIZE,
      page: current,
      spaceId: selectedSpace?.id,
    })
    const next = (res.content || []).map((ele) => ele.contactErp)
    const creators = (res.content || []).map((ele) => ele.creator)
    const modifiers = (res.content || []).map((ele) => ele.modifier)
    let mapUsers = {}
    const list = [...next, ...creators, ...modifiers]
    if (list.length) {
      const users = await getUserInfo({
        erpList: list,
      })
      mapUsers = users.reduce((pre, cur) => {
        pre[cur.userName] = cur
        return pre
      }, {})
    }

    return {
      list: (res.content || []).map((ele, idx) => {
        if (mapUsers[ele.contactErp] && Object.keys(mapUsers[ele.contactErp]).length > 1) {
          ele.userInfo = mapUsers[ele.contactErp]
        }
        if (mapUsers[ele.creator] && Object.keys(mapUsers[ele.creator]).length > 1) {
          ele.userInfoCreator = mapUsers[ele.creator]
        }
        if (mapUsers[ele.modifier] && Object.keys(mapUsers[ele.modifier]).length > 1) {
          ele.userInfoModifier = mapUsers[ele.modifier]
        }
        ele.category = [ele.category, ele.usages]
        return ele
      }),
      total: res.totalElements,
      size: res.size,
      current: res.page,
    }
  }, {})

  const onEdit = useCallback((row) => {
    setCurData(row)
    createModelDrawerRef.current?.handleChangeOpen(true)
  }, [])

  const onDelete = useCallback((row) => {
    return Modal.confirm({
      title: '提示',
      content: `确定删除 ${row.modelName} ?`,
      onOk: async () => {
        try {
          const res = await devModelsSelfDelete({
            id: row.id,
            spaceId: selectedSpace?.id,
          })
          if (res) {
            submit(params)
            message.success('删除成功')
          } else {
            message.error('删除失败')
          }
        } catch (error) {
          console.error(error)
        }
      },
    })
  }, [])

  const handleNewModelAbility = () => {
    setCurData({})
    createModelDrawerRef.current?.handleChangeOpen(true)
  }

  const handleSubmit = async (data) => {
    const param = {
      ...data,
      spaceId: selectedSpace?.id,
      category: data.category[0],
      usages: data.category[1],
    }
    if (data.id) {
      devModelsSelfSaveOrModifyFn(param)
    } else {
      devModelsSelfSaveFn(param)
    }
  }

  // 新建
  const devModelsSelfSaveFn = async (data) => {
    try {
      const res = await devModelsSelfSave(data)
      if (res) {
        message.success('创建成功')
        submit(params)
      } else {
        message.error('创建失败')
      }
    } catch (error) {
      console.error(error)
    }
  }

  // 编辑
  const devModelsSelfSaveOrModifyFn = async (data) => {
    try {
      const res = await devModelsSelfSaveOrModify(data)
      if (res) {
        message.success('编辑成功')
        submit(params)
      } else {
        message.error('编辑失败')
      }
    } catch (error) {
      console.error(error)
    }
  }

  return (
    <div className={styles.modelContent}>
      <div className={styles.header}>
        <div className={styles.headerLeft}>
          <p>管理您创建和拥有的 AI 模型，共 {tableProps?.pagination?.total || 0} 个模型</p>
        </div>
      </div>
      <Table
        columns={columns}
        scroll={{ x: 1050 }}
        size="small"
        bordered
        rowKey="id"
        {...{
          ...tableProps,
          pagination: {
            ...tableProps.pagination,
          },
        }}
      />
      <CreateModelDrawer
        ref={createModelDrawerRef}
        info={curData}
        categoryList={categoryList}
        onSubmit={handleSubmit}
      />
    </div>
  )
})

export default MyModel

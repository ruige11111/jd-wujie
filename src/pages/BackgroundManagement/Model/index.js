import React, { useState, useMemo, useCallback, useEffect, useRef } from 'react'
import {
  Breadcrumb,
  Button,
  Table,
  Tag,
  Modal,
  message,
  Tooltip,
  Cascader,
  Form,
  Input,
} from '@jd/jdesign-react';
import { Link } from 'react-router-dom'
import { PlusOutlined, ObliqueLineOutlined } from '@jd/jdesign-icons-react';
import useAntdTable from '@/hooks/useAntdTable'
import { UserInfoPopover } from '@jd/mcp-ui-components'
import dayjs from 'dayjs'
import Add from './components/add'
import {
  devModelsClassification,
  devModelsQuery,
  devModelsDelete,
} from '@/api/componentPreparation.js'
import { getUserInfo } from '@/api/common.js'
import { useAtom } from 'jotai'
import { categoryListAtom } from '@/store/modelSquare'
import css from './index.less'
import ModelIcon from '@/assets/modelIcon.png'

const { SHOW_CHILD } = Cascader

const PAGE_SIZE = 20

const params = {
  pageSize: PAGE_SIZE,
  page: 1,
}

const getTips = (str1, str2) => {
  return str1 + '：' + str2;
}

const AbilityManage = () => {
  const [curData, setCurData] = useState({})
  const [categoryList, setCategoryList] = useAtom(categoryListAtom)
  const [parentForm] = Form.useForm()
  const addRef = useRef(null)

  const fetchPortalAbilityClassify = useCallback(async () => {
    try {
      const res = await devModelsClassification()
      setCategoryList(res || [])
    } catch (error) {
      console.error(error)
      setCategoryList([])
    }
  }, [])

  useEffect(() => {
    fetchPortalAbilityClassify()
  }, [])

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
            <div className={css.modelInfo}>
              <img src={ModelIcon} alt="" />
              <div className={css.ellipsis}>
                <Tooltip title={getTips(val, row.description)} placement="topLeft">
                  <div className={css.tit}>
                    <span className="text">{val}</span>
                  </div>
                  <div className={css.desc}>{row.description}</div>
                </Tooltip>
              </div>
            </div>
          )
        },
      },
      {
        title: '模型分类',
        dataIndex: 'categorys',
        key: 'categorys',
        width: 350,
        ellipsis: true,
        render: (val, row) => {
          return (
            <Cascader
              multiple
              disabled
              value={val}
              options={categoryList}
              showCheckedStrategy={SHOW_CHILD}
              placeholder="请选择模型分类"
              style={{ width: '100%' }}
            />
          )
        },
      },
      {
        title: 'API文档',
        dataIndex: 'apiDocUrl',
        key: 'apiDocUrl',
        render: (text) => (
          <a href={text} target="_blank" rel="noreferrer">
            <Tooltip title={text}>
              <span className="text-overflow">{text}</span>
            </Tooltip>
          </a>
        ),
        width: 150,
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
          <div className={css.operate}>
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
    const res = await devModelsQuery({
      pageSize: PAGE_SIZE,
      page: current,
      ...formData,
    })
    const next = (res?.content || []).map((ele) => ele.contactErp)
    const creators = (res?.content || []).map((ele) => ele.creator)
    const modifiers = (res?.content || []).map((ele) => ele.modifier)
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
      list: (res?.content || []).map((ele, idx) => {
        if (mapUsers[ele.contactErp] && Object.keys(mapUsers[ele.contactErp]).length > 1) {
          ele.userInfo = mapUsers[ele.contactErp]
        }
        if (mapUsers[ele.creator] && Object.keys(mapUsers[ele.creator]).length > 1) {
          ele.userInfoCreator = mapUsers[ele.creator]
        }
        if (mapUsers[ele.modifier] && Object.keys(mapUsers[ele.modifier]).length > 1) {
          ele.userInfoModifier = mapUsers[ele.modifier]
        }
        if (ele.category === 'basicGeneral' || !ele.usages.includes(',')) {
          ele.categorys = [ele.category, ele.usages]
        } else {
          const usageAry = ele.usages.includes(',') ? ele.usages.split(',') : [ele.usages]
          const next = usageAry.map((it) => {
            return [ele.category, it]
          })
          ele.categorys = next
        }
        return ele
      }),
      total: res?.totalElements,
      size: res?.size,
      current: res?.page,
    }
  }, {})

  const onEdit = useCallback((row) => {
    setCurData(row)
    addRef.current?.handleChangeOpen(true)
  }, [])

  const onDelete = useCallback((row) => {
    return Modal.confirm({
      title: '提示',
      content: `确定删除 ${row.modelName} ?`,
      onOk: async () => {
        try {
          const res = await devModelsDelete({ id: row.id })
          if (res) {
            submit(params)
            message.success('删除成功')
          } else {
            message.success('删除失败')
          }
        } catch (error) {
          console.error(error)
          message.success('删除失败')
        }
      },
    })
  }, [])

  const onReset = useCallback(async () => {
    parentForm.resetFields()
    submit({
      size: PAGE_SIZE,
      page: 1,
    })
  }, [])

  const onSearch = useCallback(async () => {
    const values = await parentForm.validateFields()
    let next = {}
    if (values.modelName) next.modelName = values.modelName.trim()
    if (values.description) next.description = values.description.trim()
    if (values.category) {
      next.category = values.category?.[0]
      next.usages = values.category?.[1]
    }

    submit({
      pageSize: PAGE_SIZE,
      page: 1,
      ...next,
    })
  }, [])

  const handleNewModelAbility = () => {
    setCurData({})
    addRef.current?.handleChangeOpen(true)
  }
  return (
    <div className={css['ability']}>
      <div className="breadcrumb">
        <Breadcrumb separator={<ObliqueLineOutlined />}>
          <Breadcrumb.Item>管理</Breadcrumb.Item>
          <Breadcrumb.Item>模型管理</Breadcrumb.Item>
        </Breadcrumb>
      </div>
      <div className={css['data-table-container']}>
        <div className={css['ability-search']}>
          <Form form={parentForm} name="control-hooks" className={css['ability-search-form']}>
            <Form.Item name="modelName" label="模型名称">
              <Input placeholder="输入模型名称" />
            </Form.Item>
            <Form.Item name="description" label="模型描述">
              <Input placeholder="输入模型描述" />
            </Form.Item>
            <Form.Item name="category" label="模型分类">
              <Cascader options={categoryList} placeholder="请选择模型分类" />
            </Form.Item>
          </Form>
          <div className={css['ability-search-btns']}>
            <Button type="primary" onClick={onSearch}>
              查询
            </Button>
            <Button ghost onClick={onReset}>重置</Button>
          </div>
        </div>
        <div style={{ marginBottom: '10px', textAlign: 'right' }}>
          <Button type="primary" icon={<PlusOutlined />} onClick={handleNewModelAbility}>
            新建
          </Button>
        </div>
        <Table
          columns={columns}
          scroll={{ x: 1050 }}
          size="small"
          rowKey="id"
          bordered
          {...{
            ...tableProps,
            pagination: {
              ...tableProps.pagination,
            },
          }}
        />
        <Add
          ref={addRef}
          info={curData}
          fetchList={() => {
            submit(params)
          }}
        />
      </div>
    </div>
  )
}

export default React.memo(AbilityManage)

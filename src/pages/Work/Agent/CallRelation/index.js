import {
  authorizationCallList,
  authorizationCallMeList,
  authorizationDelete,
  modifyLimitQps,
} from '@/api/agentManage'
import { getDetailBaseInfo } from '@/api/detail'
import useAntdTable from '@/hooks/useAntdTable'
import { CopyButton } from '@jd/mcp-ui-components'
import { Breadcrumb, Button, Form, Input, message, Modal, Space, Table, Tabs } from 'antd'
import { useCallback, useEffect, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import AdjustLimitModal from '../../components/AdjustLimitModal/index.js'
import styles from './index.less'

// 标签页配置
const tabItems = [
  {
    key: 'upstream',
    label: '调用来源',
  },
  {
    key: 'downstream',
    label: '已申请调用对象',
  },
]

const jdosTabItems = [
  {
    key: 'downstream',
    label: '已申请调用对象',
  },
]

const CallRelation = () => {
  const [activeTab, setActiveTab] = useState('upstream')
  const { id } = useParams()
  const [searchParams] = useSearchParams()
  const query = Object.fromEntries(searchParams.entries())
  const [adjustModalVisible, setAdjustModalVisible] = useState(false)
  const [sourceId, setSourceId] = useState('')
  const [currentLimit, setCurrentLimit] = useState('')
  const [modal, contextHolder] = Modal.useModal()
  const [form] = Form.useForm()

  const items = [
    {
      title: <Link to="/work/agent">Agent管理</Link>,
    },
    {
      title: '调用关系',
    },
  ]

  const fetchDetailBaseInfo = useCallback(async () => {
    try {
      const res = await getDetailBaseInfo({ agentId: id })
      const next = res || {}
      form.setFieldsValue(next)
    } catch (error) {
      console.error(error)
    } finally {
    }
  }, [id])

  //表格数据获取
  const fetchTableData = async (params) => {
    if (activeTab === 'upstream') {
      const res = await authorizationCallMeList({
        pageSize: params.pageSize,
        page: params.current,
        agentId: id,
      })

      return {
        list: res.content,
        total: res.totalElements,
        size: res.size,
        current: res.page,
      }
    }

    if (activeTab === 'downstream') {
      const appId = form.getFieldValue('appId')
      let sentAppId
      if (query.app == 2) {
        const match = appId.match(/\(([^)]+)\)/)
        sentAppId = match ? match[1] : appId
      } else {
        sentAppId = appId
      }
      const res = await authorizationCallList({
        pageSize: params.pageSize,
        page: params.current,
        appId: sentAppId,
      })

      return {
        list: res.content,
        total: res.totalElements,
        size: res.size,
        current: res.page,
      }
    }
  }

  const {
    tableProps,
    search: { submit },
  } = useAntdTable(fetchTableData)

  useEffect(() => {
    if (query.app == 1) {
      fetchDetailBaseInfo()
      setActiveTab('upstream')
    } else {
      form.setFieldsValue(query)
      setActiveTab('downstream')
    }
  }, [searchParams])

  // tab切换调用不同接口
  const handleTabChange = (activeKey) => {
    setActiveTab(activeKey)
    submit()
  }

  const columns = [
    {
      title: '调用来源类型',
      dataIndex: 'appType',
      key: 'appType',
      render: (text) => <span>{text === 1 ? '智能体' : 'Jdos应用'}</span>,
    },
    {
      title: '应用名称',
      dataIndex: 'appName',
      key: 'appName',
    },
    {
      title: '限流值',
      dataIndex: 'limitQps',
      key: 'limitQps',
      render: (text, record) => (
        <Space>
          {text}
          <Button type="link" size="small" onClick={() => handleOpenAdjust(record)}>
            调整
          </Button>
        </Space>
      ),
    },
    {
      title: '申请人',
      dataIndex: 'creator',
      key: 'creator',
    },
    {
      title: '创建时间',
      dataIndex: 'createTime',
      key: 'createTime',
    },
    {
      title: '操作',
      key: 'action',
      render: (_, record) => (
        <Button type="link" danger onClick={() => handleDeleteThis(record)}>
          删除
        </Button>
      ),
    },
  ]

  const AppliedColumns = [
    {
      title: '调用对象类型',
      dataIndex: 'appType',
      key: 'appType',
      render: (text) => <span>{text === 1 ? '智能体' : 'Jdos应用'}</span>,
    },
    {
      title: '调用对象名称',
      dataIndex: 'agentName',
      key: 'agentName',
    },
    {
      title: '限流值',
      dataIndex: 'limitQps',
      key: 'limitQps',
    },
    {
      title: '申请人',
      dataIndex: 'creator',
      key: 'creator',
    },
    {
      title: '创建时间',
      dataIndex: 'createTime',
      key: 'createTime',
    },
    {
      title: '操作',
      key: 'action',
      render: (_, record) => (
        <Button type="link" danger onClick={() => handleDeleteThis(record)}>
          删除
        </Button>
      ),
    },
  ]

  // 删除
  const handleDeleteCurrent = async (id) => {
    try {
      const res = await authorizationDelete({
        id: id,
      })
      message.success('删除成功')
      submit()
    } catch (error) {
      console.error(error)
      message.error('删除失败')
    } finally {
    }
  }

  // 调整阈值
  const handleAdjust = async (data) => {
    try {
      const res = await modifyLimitQps({
        id: sourceId,
        limitQps: data,
      })
      if (res) {
        message.success('限流值调整成功')
        handleCloseAdjustModal()
        submit()
      }
    } catch (error) {
      console.error(error)
      message.success('限流值调整失败')
    } finally {
    }
  }

  // 删除
  const handleDeleteThis = (record) => {
    modal.confirm({
      title: '提示',
      content: `您确定要删除${record.appName}对${record.agentName}的调用权限？`,
      okText: '确认',
      cancelText: '取消',
      onOk: () => {
        handleDeleteCurrent(record.id)
      },
    })
  }

  const handleOpenAdjust = (record) => {
    setSourceId(record.id)
    setCurrentLimit(record.limitQps)
    setAdjustModalVisible(true)
  }

  const handleCloseAdjustModal = () => {
    setAdjustModalVisible(false)
  }

  return (
    <div className={styles.callRelation}>
      <div className={styles.header}>
        <Breadcrumb items={items} />
      </div>
      <div className={styles.callRelationWrapper}>
        <div className={styles.title}>
          {query.app == 1 ? '智能体名称' : 'Jdos应用名称'}：{query.name}
        </div>
        <Form labelAlign="left" form={form} layout="inline">
          <Form.Item label="AppID" name="appId">
            <Input addonAfter={<CopyButton content={form.getFieldValue('appId')} />} readOnly />
          </Form.Item>
          <Form.Item label="token" name="token">
            <Input addonAfter={<CopyButton content={form.getFieldValue('token')} />} readOnly />
          </Form.Item>
          {query.app == 1 ? (
            <>
              <Form.Item label="首选端点Url" name={['mainUrlTransport', 'url']}>
                <Input
                  addonAfter={
                    <CopyButton content={form.getFieldValue(['mainUrlTransport', 'url'])} />
                  }
                  readOnly
                />
              </Form.Item>
              <Form.Item label="传输协议">
                <span>{form.getFieldValue(['mainUrlTransport', 'transport'])}</span>
              </Form.Item>
            </>
          ) : (
            ''
          )}
        </Form>
        <Tabs
          size="small"
          items={query.app == 1 ? tabItems : jdosTabItems}
          onChange={handleTabChange}
          activeKey={activeTab}
        />
        {/* 表格 */}
        <Table
          columns={activeTab === 'upstream' ? columns : AppliedColumns}
          rowKey="id"
          size="middle"
          {...tableProps}
          pagination={{
            ...tableProps.pagination,
          }}
        />
      </div>

      {/* 修改弹窗 */}
      <AdjustLimitModal
        visible={adjustModalVisible}
        currentLimit={currentLimit}
        onCancel={handleCloseAdjustModal}
        onOk={handleAdjust}
      />
      {contextHolder}
    </div>
  )
}

export default CallRelation

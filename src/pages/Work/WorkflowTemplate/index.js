import React, { useState, useEffect } from 'react'
import { Table, Input, Button, Tag, Space, message, Modal } from 'antd'
import { SearchOutlined, PlusOutlined, EditOutlined, DeleteFilled } from '@ant-design/icons'
import { useNavigate } from 'react-router-dom'
import WorkflowTemplateModal from './components/WorkflowTemplateModal'
import {
  workflowTemplatePageList,
  workflowTemplateTags,
  workflowTemplateDelete,
  workflowTemplateDetail,
} from '@/api/workflowTemplate'
import { removeEmpty } from '@/utils/format'
import styles from './index.less'

const WorkflowTemplate = () => {
  const navigate = useNavigate()
  const [dataSource, setDataSource] = useState([])
  const [selectedRowKeys, setSelectedRowKeys] = useState([])
  const [searchText, setSearchText] = useState('')
  const [loading, setLoading] = useState(false)
  const [pagination, setPagination] = useState({
    current: 1,
    pageSize: 20,
  })
  const [total, setTotal] = useState(0)
  const [modalVisible, setModalVisible] = useState(false)
  const [editData, setEditData] = useState(null)
  const [availableTags, setAvailableTags] = useState([])

  // 获取列表数据
  const fetchData = async () => {
    setLoading(true)
    try {
      const params = removeEmpty({
        page: pagination.current,
        pageSize: pagination.pageSize,
        keyword: searchText || undefined,
      })
      const res = await workflowTemplatePageList(params)
      if (res) {
        const list = res.content || []
        setDataSource(list)
        setTotal(res.totalElements || 0)
      } else {
        setDataSource([])
        setTotal(0)
      }
    } catch (error) {
      message.error('获取工作流模版列表失败')
      setDataSource([])
      setTotal(0)
    } finally {
      setLoading(false)
    }
  }

  // 获取标签列表
  const fetchTags = async () => {
    try {
      const res = await workflowTemplateTags()
      if (res) {
        const tags = res || []
        setAvailableTags(tags)
      } else {
        setAvailableTags([])
      }
    } catch (error) {
      setAvailableTags([])
    }
  }

  // 初始化加载标签
  useEffect(() => {
    fetchTags()
  }, [])

  useEffect(() => {
    fetchData()
  }, [searchText, pagination])

  // 处理搜索
  const handleSearch = (value) => {
    setSearchText(value)
    setPagination({
      ...pagination,
      current: 1,
    })
  }

  // 处理编辑
  const handleEdit = async (record) => {
    try {
      setLoading(true)
      // 调用详情接口获取完整数据
      const detailData = await workflowTemplateDetail(record.id)

      if (detailData) {
        setEditData(detailData)
        setModalVisible(true)
      }
    } finally {
      setLoading(false)
    }
  }

  // 处理删除
  const handleDelete = (record) => {
    Modal.confirm({
      title: '确认删除',
      content: `确定要删除工作流"${record.name}"吗？`,
      onOk: async () => {
        try {
          // 调用删除接口
          const res = await workflowTemplateDelete(record.id)
          if (res) {
            message.success('删除成功')
            // 清除选中状态
            setSelectedRowKeys(selectedRowKeys.filter((key) => key !== record.id))
            // 删除成功后刷新列表
            await fetchData()
          }
        } catch (error) {
          message.error('删除失败')
        }
      },
    })
  }

  // 处理新建工作流
  const handleCreate = () => {
    setEditData(null)
    setModalVisible(true)
  }

  // 处理弹框确认
  const handleModalOk = async () => {
    setModalVisible(false)
    setEditData(null)
    // 刷新列表
    await fetchData()
  }

  // 处理弹框取消
  const handleModalCancel = () => {
    setModalVisible(false)
    setEditData(null)
  }

  // 处理查看详情
  const handleViewDetail = (record) => {
    navigate(`/work/workflowTemplate/detail/${record.id}`)
  }

  // 表格列定义
  const columns = [
    {
      title: '工作流名称',
      dataIndex: 'name',
      key: 'name',
      width: 200,
      render: (text, record) => (
        <span
          style={{ fontWeight: 'bold', color: '#000', cursor: 'pointer' }}
          onClick={() => handleViewDetail(record)}
        >
          {text}
        </span>
      ),
    },
    {
      title: '标签',
      dataIndex: 'tags',
      key: 'tags',
      width: 300,
      render: (tags) => {
        // 处理标签可能是字符串、数组或空值的情况
        if (!tags) return null
        const tagList = Array.isArray(tags)
          ? tags
          : typeof tags === 'string'
            ? tags.split(/[,，]/)
            : []
        return (
          <Space size={[0, 8]} wrap>
            {tagList.map((tag, index) => (
              <Tag key={index}>{tag}</Tag>
            ))}
          </Space>
        )
      },
    },
    {
      title: '创建人',
      dataIndex: 'creator',
      key: 'creator',
      width: 120,
    },
    {
      title: '创建时间',
      dataIndex: 'createTime',
      key: 'createTime',
      width: 180,
    },
    {
      title: '操作',
      key: 'action',
      width: 120,
      render: (_, record) => (
        <Space size="middle">
          <Button
            type="text"
            icon={<EditOutlined />}
            onClick={() => handleEdit(record)}
            title="编辑"
          />
          <Button
            type="text"
            icon={<DeleteFilled />}
            onClick={() => handleDelete(record)}
            title="删除"
          />
        </Space>
      ),
    },
  ]

  // 处理分页变化
  const handleTableChange = (newPagination) => {
    setPagination({
      current: newPagination.current,
      pageSize: newPagination.pageSize,
    })
  }

  // 处理全选
  const rowSelection = {
    selectedRowKeys,
    onChange: (selectedKeys) => {
      setSelectedRowKeys(selectedKeys)
    },
    onSelectAll: (selected, selectedRows, changeRows) => {
      if (selected) {
        const allKeys = dataSource.map((item) => item.id)
        setSelectedRowKeys(allKeys)
      } else {
        setSelectedRowKeys([])
      }
    },
  }

  return (
    <div className={styles.container}>
      {/* 头部区域 */}
      <div className={styles.header}>
        <h1 className={styles.title}>工作流模版管理</h1>
        <div className={styles.headerRight}>
          <Input
            placeholder="搜索工作流名称、标签、创建人..."
            prefix={<SearchOutlined />}
            allowClear
            onPressEnter={(e) => handleSearch(e.target.value)}
            onBlur={(e) => handleSearch(e.target.value)}
            style={{ width: 300, marginRight: 16 }}
          />
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={handleCreate}
            className={styles.createButton}
          >
            新建工作流
          </Button>
        </div>
      </div>

      {/* 表格区域 */}
      <div className={styles.tableContainer}>
        <Table
          columns={columns}
          dataSource={dataSource}
          rowKey="id"
          loading={loading}
          rowSelection={rowSelection}
          pagination={{
            current: pagination.current,
            pageSize: pagination.pageSize,
            total: total,
            showTotal: (total) => `共${total}条记录, 每页显示${pagination.pageSize}条`,
          }}
          onChange={handleTableChange}
          size="middle"
        />
      </div>

      {/* 新建/编辑弹框 */}
      <WorkflowTemplateModal
        visible={modalVisible}
        onCancel={handleModalCancel}
        onOk={handleModalOk}
        editData={editData}
        availableTags={availableTags}
      />
    </div>
  )
}

export default WorkflowTemplate

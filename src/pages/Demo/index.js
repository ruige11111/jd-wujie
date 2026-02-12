import {
  Button,
  Card,
  Checkbox,
  DatePicker,
  Form,
  Input,
  InputNumber,
  Modal,
  Select,
  Space,
  Table,
  Tabs,
  Tag,
  message,
} from 'antd'
import { DeleteOutlined, EditOutlined, PlusOutlined, SearchOutlined } from '@ant-design/icons'
import React, { useCallback, useMemo, useState } from 'react'
import dayjs from 'dayjs'
import css from './index.less'

// ==================== 常量与配置 ====================

const STATUS_OPTIONS = [
  { label: '草稿', value: 'draft' },
  { label: '待审核', value: 'pending' },
  { label: '已发布', value: 'published' },
  { label: '已驳回', value: 'rejected' },
  { label: '已归档', value: 'archived' },
]

const PRIORITY_OPTIONS = [
  { label: '低', value: 'low' },
  { label: '中', value: 'medium' },
  { label: '高', value: 'high' },
  { label: '紧急', value: 'urgent' },
]

const CATEGORY_OPTIONS = [
  { label: '技术', value: 'tech' },
  { label: '产品', value: 'product' },
  { label: '设计', value: 'design' },
  { label: '运营', value: 'ops' },
  { label: '其他', value: 'other' },
]

const PAGE_SIZE_OPTIONS = [10, 20, 50, 100]
const DEFAULT_PAGE_SIZE = 20

const HELP_SECTIONS = [
  {
    title: '数据列表',
    content:
      '支持按关键词、状态、优先级、分类、创建时间筛选；支持排序、分页、多选与批量删除；支持单条编辑与删除。',
  },
  {
    title: '高级表单',
    content:
      '包含名称、描述、状态、优先级、分类、进度、金额等字段，带校验与提交后通知选项；提交为模拟请求。',
  },
  {
    title: '概览',
    content:
      '统计卡片展示总条数、已发布、待审核、总金额、平均进度；分类分布为条形图占位；最近操作记录展示最新若干条。',
  },
]

// 导出配置供外部或测试使用（仅 Demo 页内部使用）
const DEMO_EXPORT_CONFIG = {
  statusOptions: STATUS_OPTIONS,
  priorityOptions: PRIORITY_OPTIONS,
  categoryOptions: CATEGORY_OPTIONS,
  pageSizeOptions: PAGE_SIZE_OPTIONS,
  defaultPageSize: DEFAULT_PAGE_SIZE,
}

// 根据当前数据计算可用的状态筛选选项（仅用于展示）
const getAvailableStatusCounts = (data) => {
  const counts = {}
  STATUS_OPTIONS.forEach((opt) => {
    counts[opt.value] = data.filter((d) => d.status === opt.value).length
  })
  return counts
}

// ==================== 子组件：状态分布摘要 ====================

const StatusCountSummary = ({ dataSource }) => {
  const counts = useMemo(() => getAvailableStatusCounts(dataSource), [dataSource])
  return (
    <Card title="状态分布" size="small" className={css.statusSummaryCard}>
      <div className={css.statusSummaryRow}>
        {STATUS_OPTIONS.map((opt) => (
          <span key={opt.value} className={css.statusSummaryItem}>
            {opt.label}: {counts[opt.value] ?? 0}
          </span>
        ))}
      </div>
    </Card>
  )
}

// ==================== 模拟数据生成 ====================

const generateMockTableData = (count = 100) => {
  const statuses = ['draft', 'pending', 'published', 'rejected', 'archived']
  const priorities = ['low', 'medium', 'high', 'urgent']
  const categories = ['tech', 'product', 'design', 'ops', 'other']
  const result = []
  for (let i = 1; i <= count; i++) {
    result.push({
      id: `id-${i}`,
      name: `条目-${i}`,
      description: `这是第 ${i} 条记录的描述信息，用于演示表格数据的展示与筛选。`,
      status: statuses[i % statuses.length],
      priority: priorities[i % priorities.length],
      category: categories[i % categories.length],
      progress: Math.floor(Math.random() * 101),
      amount: Math.floor(Math.random() * 10000) + 100,
      createdAt: dayjs()
        .subtract(i % 30, 'day')
        .toISOString(),
      updatedAt: dayjs()
        .subtract(i % 7, 'day')
        .toISOString(),
      owner: `用户${(i % 5) + 1}`,
      tags: ['标签A', '标签B', '标签C'].slice(0, (i % 3) + 1),
    })
  }
  return result
}

const MOCK_TABLE_DATA = generateMockTableData(100)

// ==================== 工具函数 ====================

const formatDateTime = (isoString) => {
  if (!isoString) return '-'
  return dayjs(isoString).format('YYYY-MM-DD HH:mm')
}

const getStatusTagColor = (status) => {
  const map = {
    draft: 'default',
    pending: 'processing',
    published: 'success',
    rejected: 'error',
    archived: 'default',
  }
  return map[status] || 'default'
}

const getStatusLabel = (status) => {
  const item = STATUS_OPTIONS.find((o) => o.value === status)
  return item ? item.label : status
}

const getPriorityTagColor = (priority) => {
  const map = {
    low: 'default',
    medium: 'processing',
    high: 'warning',
    urgent: 'error',
  }
  return map[priority] || 'default'
}

const getPriorityLabel = (priority) => {
  const item = PRIORITY_OPTIONS.find((o) => o.value === priority)
  return item ? item.label : priority
}

const getCategoryLabel = (category) => {
  const item = CATEGORY_OPTIONS.find((o) => o.value === category)
  return item ? item.label : category
}

// 表单校验：名称不能为空且长度 2-50
const validateName = (_, value) => {
  if (!value || !String(value).trim()) {
    return Promise.reject(new Error('请输入名称'))
  }
  if (String(value).length < 2 || String(value).length > 50) {
    return Promise.reject(new Error('名称长度为 2-50 个字符'))
  }
  return Promise.resolve()
}

// 表单校验：描述可选，最大 500 字
const validateDescription = (_, value) => {
  if (value && String(value).length > 500) {
    return Promise.reject(new Error('描述最多 500 个字符'))
  }
  return Promise.resolve()
}

// 表单校验：进度 0-100
const validateProgress = (_, value) => {
  if (value === undefined || value === null) return Promise.resolve()
  const num = Number(value)
  if (Number.isNaN(num) || num < 0 || num > 100) {
    return Promise.reject(new Error('进度为 0-100 的整数'))
  }
  return Promise.resolve()
}

// 表单校验：金额大于 0
const validateAmount = (_, value) => {
  if (value === undefined || value === null) return Promise.resolve()
  const num = Number(value)
  if (Number.isNaN(num) || num < 0) {
    return Promise.reject(new Error('金额须大于等于 0'))
  }
  return Promise.resolve()
}

// ==================== 子组件：筛选栏 ====================

const FilterBar = ({ filters, onSearch, onReset, loading }) => {
  const [form] = Form.useForm()

  const handleSearch = useCallback(() => {
    form.validateFields().then((values) => {
      onSearch(values)
    })
  }, [form, onSearch])

  const handleReset = useCallback(() => {
    form.resetFields()
    onReset()
  }, [form, onReset])

  return (
    <Card className={css.filterCard} size="small">
      <Form form={form} layout="inline" initialValues={filters} className={css.filterForm}>
        <Form.Item name="keyword" label="关键词">
          <Input placeholder="名称/描述" allowClear style={{ width: 180 }} />
        </Form.Item>
        <Form.Item name="status" label="状态">
          <Select placeholder="全部" allowClear style={{ width: 120 }} options={STATUS_OPTIONS} />
        </Form.Item>
        <Form.Item name="priority" label="优先级">
          <Select placeholder="全部" allowClear style={{ width: 120 }} options={PRIORITY_OPTIONS} />
        </Form.Item>
        <Form.Item name="category" label="分类">
          <Select placeholder="全部" allowClear style={{ width: 120 }} options={CATEGORY_OPTIONS} />
        </Form.Item>
        <Form.Item name="dateRange" label="创建时间">
          <DatePicker.RangePicker
            showTime={false}
            style={{ width: 240 }}
            placeholder={['开始日期', '结束日期']}
          />
        </Form.Item>
        <Form.Item>
          <Space>
            <Button
              type="primary"
              icon={<SearchOutlined />}
              onClick={handleSearch}
              loading={loading}
            >
              查询
            </Button>
            <Button onClick={handleReset}>重置</Button>
          </Space>
        </Form.Item>
      </Form>
    </Card>
  )
}

// ==================== 子组件：数据表格区域 ====================

const DataTableSection = ({
  dataSource,
  loading,
  pagination,
  onPageChange,
  onEdit,
  onDelete,
  onBatchDelete,
}) => {
  const [selectedRowKeys, setSelectedRowKeys] = useState([])

  const columns = useMemo(
    () => [
      {
        title: 'ID',
        dataIndex: 'id',
        key: 'id',
        width: 100,
        ellipsis: true,
        render: (text) => <span className={css.mono}>{text}</span>,
      },
      {
        title: '名称',
        dataIndex: 'name',
        key: 'name',
        width: 120,
        sorter: (a, b) => (a.name || '').localeCompare(b.name || ''),
        render: (text) => <strong>{text}</strong>,
      },
      {
        title: '描述',
        dataIndex: 'description',
        key: 'description',
        ellipsis: true,
        width: 200,
      },
      {
        title: '状态',
        dataIndex: 'status',
        key: 'status',
        width: 90,
        filters: STATUS_OPTIONS.map((o) => ({ text: o.label, value: o.value })),
        onFilter: (value, record) => record.status === value,
        render: (status) => <Tag color={getStatusTagColor(status)}>{getStatusLabel(status)}</Tag>,
      },
      {
        title: '优先级',
        dataIndex: 'priority',
        key: 'priority',
        width: 90,
        render: (priority) => (
          <Tag color={getPriorityTagColor(priority)}>{getPriorityLabel(priority)}</Tag>
        ),
      },
      {
        title: '分类',
        dataIndex: 'category',
        key: 'category',
        width: 80,
        render: (category) => getCategoryLabel(category),
      },
      {
        title: '进度',
        dataIndex: 'progress',
        key: 'progress',
        width: 100,
        sorter: (a, b) => (a.progress || 0) - (b.progress || 0),
        render: (progress) => <span className={css.progressText}>{progress}%</span>,
      },
      {
        title: '金额',
        dataIndex: 'amount',
        key: 'amount',
        width: 100,
        sorter: (a, b) => (a.amount || 0) - (b.amount || 0),
        render: (amount) => <span>{amount?.toLocaleString()}</span>,
      },
      {
        title: '创建时间',
        dataIndex: 'createdAt',
        key: 'createdAt',
        width: 160,
        sorter: (a, b) => new Date(a.createdAt) - new Date(b.createdAt),
        render: (createdAt) => formatDateTime(createdAt),
      },
      {
        title: '负责人',
        dataIndex: 'owner',
        key: 'owner',
        width: 80,
      },
      {
        title: '操作',
        key: 'actions',
        width: 120,
        fixed: 'right',
        render: (_, record) => (
          <Space size="small">
            <Button type="link" size="small" icon={<EditOutlined />} onClick={() => onEdit(record)}>
              编辑
            </Button>
            <Button
              type="link"
              size="small"
              danger
              icon={<DeleteOutlined />}
              onClick={() => onDelete(record)}
            >
              删除
            </Button>
          </Space>
        ),
      },
    ],
    [onEdit, onDelete],
  )

  const rowSelection = useMemo(
    () => ({
      selectedRowKeys,
      onChange: (keys) => setSelectedRowKeys(keys),
    }),
    [selectedRowKeys],
  )

  const handleBatchDelete = useCallback(() => {
    if (selectedRowKeys.length === 0) {
      message.warning('请先勾选要删除的项')
      return
    }
    onBatchDelete(selectedRowKeys)
    setSelectedRowKeys([])
  }, [selectedRowKeys, onBatchDelete])

  return (
    <Card title="数据列表" className={css.tableCard}>
      <div className={css.tableToolbar}>
        <Button
          type="primary"
          danger
          icon={<DeleteOutlined />}
          onClick={handleBatchDelete}
          disabled={selectedRowKeys.length === 0}
        >
          批量删除 ({selectedRowKeys.length})
        </Button>
      </div>
      <Table
        rowSelection={rowSelection}
        columns={columns}
        dataSource={dataSource}
        rowKey="id"
        loading={loading}
        pagination={{
          ...pagination,
          showSizeChanger: true,
          showQuickJumper: true,
          showTotal: (total) => `共 ${total} 条`,
          pageSizeOptions: PAGE_SIZE_OPTIONS,
        }}
        onChange={(pag) => {
          onPageChange({
            current: pag.current,
            pageSize: pag.pageSize,
          })
        }}
        scroll={{ x: 1400 }}
        size="small"
      />
    </Card>
  )
}

// ==================== 子组件：统计卡片 ====================

const StatsCards = ({ dataSource }) => {
  const stats = useMemo(() => {
    const total = dataSource.length
    const published = dataSource.filter((d) => d.status === 'published').length
    const pending = dataSource.filter((d) => d.status === 'pending').length
    const totalAmount = dataSource.reduce((sum, d) => sum + (d.amount || 0), 0)
    const avgProgress =
      total > 0 ? Math.round(dataSource.reduce((sum, d) => sum + (d.progress || 0), 0) / total) : 0
    return {
      total,
      published,
      pending,
      totalAmount,
      avgProgress,
    }
  }, [dataSource])

  const cards = useMemo(
    () => [
      { title: '总条数', value: stats.total, color: '#1890ff' },
      { title: '已发布', value: stats.published, color: '#52c41a' },
      { title: '待审核', value: stats.pending, color: '#faad14' },
      { title: '总金额', value: stats.totalAmount.toLocaleString(), color: '#722ed1' },
      { title: '平均进度', value: `${stats.avgProgress}%`, color: '#13c2c2' },
    ],
    [stats],
  )

  return (
    <div className={css.statsRow}>
      {cards.map((card) => (
        <Card key={card.title} size="small" className={css.statCard}>
          <div className={css.statContent} style={{ borderLeftColor: card.color }}>
            <div className={css.statTitle}>{card.title}</div>
            <div className={css.statValue}>{card.value}</div>
          </div>
        </Card>
      ))}
    </div>
  )
}

// ==================== 子组件：简易图表占位 ====================

const SimpleChartPlaceholder = ({ dataSource }) => {
  const chartData = useMemo(() => {
    const byCategory = {}
    dataSource.forEach((d) => {
      const key = d.category || 'other'
      byCategory[key] = (byCategory[key] || 0) + 1
    })
    return CATEGORY_OPTIONS.map((opt) => ({
      category: opt.label,
      value: byCategory[opt.value] || 0,
    }))
  }, [dataSource])

  const maxValue = useMemo(() => {
    const max = Math.max(...chartData.map((d) => d.value), 1)
    return max
  }, [chartData])

  return (
    <Card title="分类分布" size="small" className={css.chartCard}>
      <div className={css.chartBars}>
        {chartData.map((item) => (
          <div key={item.category} className={css.chartBarRow}>
            <span className={css.chartBarLabel}>{item.category}</span>
            <div className={css.chartBarTrack}>
              <div
                className={css.chartBarFill}
                style={{
                  width: `${maxValue > 0 ? (item.value / maxValue) * 100 : 0}%`,
                }}
              />
            </div>
            <span className={css.chartBarValue}>{item.value}</span>
          </div>
        ))}
      </div>
    </Card>
  )
}

// ==================== 子组件：帮助说明 ====================

const HelpCard = () => (
  <Card title="功能说明" size="small" className={css.helpCard}>
    {HELP_SECTIONS.map((section) => (
      <div key={section.title} className={css.helpSection}>
        <div className={css.helpTitle}>{section.title}</div>
        <div className={css.helpContent}>{section.content}</div>
      </div>
    ))}
  </Card>
)

// ==================== 子组件：操作日志面板 ====================

const OperationLogPanel = ({ dataSource, maxItems = 20 }) => {
  const logs = useMemo(() => {
    const sorted = [...dataSource]
      .sort((a, b) => new Date(b.updatedAt || b.createdAt) - new Date(a.updatedAt || a.createdAt))
      .slice(0, maxItems)
    return sorted.map((d, index) => ({
      key: d.id || index,
      time: formatDateTime(d.updatedAt || d.createdAt),
      name: d.name,
      status: getStatusLabel(d.status),
      owner: d.owner,
    }))
  }, [dataSource, maxItems])

  const logColumns = useMemo(
    () => [
      { title: '时间', dataIndex: 'time', key: 'time', width: 160 },
      { title: '名称', dataIndex: 'name', key: 'name', ellipsis: true },
      { title: '状态', dataIndex: 'status', key: 'status', width: 80 },
      { title: '负责人', dataIndex: 'owner', key: 'owner', width: 80 },
    ],
    [],
  )

  return (
    <Card title="最近操作记录" size="small" className={css.logCard}>
      <Table columns={logColumns} dataSource={logs} rowKey="key" pagination={false} size="small" />
    </Card>
  )
}

// ==================== 子组件：创建/编辑弹窗 ====================

const CreateEditModal = ({ visible, initialValues, onOk, onCancel, loading }) => {
  const [form] = Form.useForm()
  const isEdit = !!initialValues?.id

  const handleOk = useCallback(() => {
    form.validateFields().then((values) => {
      const payload = {
        ...values,
        createdAt: values.createdAt ? dayjs(values.createdAt).toISOString() : undefined,
      }
      onOk(payload)
      form.resetFields()
    })
  }, [form, onOk])

  const handleCancel = useCallback(() => {
    form.resetFields()
    onCancel()
  }, [form, onCancel])

  React.useEffect(() => {
    if (visible) {
      if (initialValues) {
        form.setFieldsValue({
          ...initialValues,
          createdAt: initialValues.createdAt ? dayjs(initialValues.createdAt) : undefined,
        })
      } else {
        form.resetFields()
      }
    }
  }, [visible, initialValues, form])

  return (
    <Modal
      title={isEdit ? '编辑记录' : '新建记录'}
      open={visible}
      onOk={handleOk}
      onCancel={handleCancel}
      confirmLoading={loading}
      width={640}
      destroyOnClose
      afterClose={() => form.resetFields()}
    >
      <Form
        form={form}
        layout="vertical"
        initialValues={{
          status: 'draft',
          priority: 'medium',
          category: 'tech',
          progress: 0,
          amount: 0,
        }}
      >
        <Form.Item
          name="name"
          label="名称"
          rules={[{ required: true }, { validator: validateName }]}
        >
          <Input placeholder="请输入名称" maxLength={50} showCount />
        </Form.Item>
        <Form.Item name="description" label="描述" rules={[{ validator: validateDescription }]}>
          <Input.TextArea placeholder="请输入描述" rows={3} maxLength={500} showCount />
        </Form.Item>
        <Form.Item name="status" label="状态" rules={[{ required: true }]}>
          <Select options={STATUS_OPTIONS} placeholder="请选择状态" />
        </Form.Item>
        <Form.Item name="priority" label="优先级" rules={[{ required: true }]}>
          <Select options={PRIORITY_OPTIONS} placeholder="请选择优先级" />
        </Form.Item>
        <Form.Item name="category" label="分类" rules={[{ required: true }]}>
          <Select options={CATEGORY_OPTIONS} placeholder="请选择分类" />
        </Form.Item>
        <Form.Item name="progress" label="进度" rules={[{ validator: validateProgress }]}>
          <InputNumber min={0} max={100} style={{ width: '100%' }} addonAfter="%" />
        </Form.Item>
        <Form.Item name="amount" label="金额" rules={[{ validator: validateAmount }]}>
          <InputNumber min={0} style={{ width: '100%' }} precision={2} />
        </Form.Item>
        <Form.Item name="owner" label="负责人">
          <Input placeholder="请输入负责人" />
        </Form.Item>
        <Form.Item name="createdAt" label="创建时间">
          <DatePicker showTime style={{ width: '100%' }} />
        </Form.Item>
      </Form>
    </Modal>
  )
}

// ==================== 子组件：高级表单 Tab ====================

const AdvancedFormTab = () => {
  const [form] = Form.useForm()
  const [submitLoading, setSubmitLoading] = useState(false)

  const onFinish = useCallback(
    (values) => {
      setSubmitLoading(true)
      setTimeout(() => {
        console.log('Form values:', values)
        message.success('表单提交成功（演示）')
        setSubmitLoading(false)
        form.resetFields()
      }, 800)
    },
    [form],
  )

  return (
    <Card title="高级表单示例" className={css.formCard}>
      <Form
        form={form}
        layout="vertical"
        onFinish={onFinish}
        initialValues={{
          status: 'draft',
          priority: 'medium',
          category: 'tech',
          progress: 0,
          amount: 0,
          notify: true,
        }}
      >
        <Form.Item
          name="name"
          label="名称"
          rules={[{ required: true }, { validator: validateName }]}
        >
          <Input placeholder="请输入名称" maxLength={50} showCount />
        </Form.Item>
        <Form.Item name="description" label="描述" rules={[{ validator: validateDescription }]}>
          <Input.TextArea placeholder="请输入描述" rows={3} maxLength={500} showCount />
        </Form.Item>
        <Form.Item name="status" label="状态" rules={[{ required: true }]}>
          <Select options={STATUS_OPTIONS} placeholder="请选择状态" />
        </Form.Item>
        <Form.Item name="priority" label="优先级" rules={[{ required: true }]}>
          <Select options={PRIORITY_OPTIONS} placeholder="请选择优先级" />
        </Form.Item>
        <Form.Item name="category" label="分类" rules={[{ required: true }]}>
          <Select options={CATEGORY_OPTIONS} placeholder="请选择分类" />
        </Form.Item>
        <Form.Item name="progress" label="进度" rules={[{ validator: validateProgress }]}>
          <InputNumber min={0} max={100} style={{ width: '100%' }} addonAfter="%" />
        </Form.Item>
        <Form.Item name="amount" label="金额" rules={[{ validator: validateAmount }]}>
          <InputNumber min={0} style={{ width: '100%' }} precision={2} />
        </Form.Item>
        <Form.Item name="notify" valuePropName="checked" label="提交后通知">
          <Checkbox>提交后发送站内通知</Checkbox>
        </Form.Item>
        <Form.Item>
          <Space>
            <Button type="primary" htmlType="submit" loading={submitLoading}>
              提交
            </Button>
            <Button onClick={() => form.resetFields()}>重置</Button>
          </Space>
        </Form.Item>
      </Form>
    </Card>
  )
}

// ==================== 主组件：Demo 页 ====================

const DemoPage = () => {
  const [tableData, setTableData] = useState(MOCK_TABLE_DATA)
  const [filteredData, setFilteredData] = useState(MOCK_TABLE_DATA)
  const [loading, setLoading] = useState(false)
  const [modalVisible, setModalVisible] = useState(false)
  const [modalLoading, setModalLoading] = useState(false)
  const [editingRecord, setEditingRecord] = useState(null)
  const [filters, setFilters] = useState({})
  const [pagination, setPagination] = useState({
    current: 1,
    pageSize: DEFAULT_PAGE_SIZE,
    total: MOCK_TABLE_DATA.length,
  })

  const currentPageData = useMemo(() => {
    const { current, pageSize } = pagination
    const start = (current - 1) * pageSize
    return filteredData.slice(start, start + pageSize)
  }, [filteredData, pagination])

  const handleSearch = useCallback(
    (values) => {
      setLoading(true)
      setFilters(values)
      setTimeout(() => {
        let result = [...tableData]
        if (values.keyword) {
          const kw = String(values.keyword).trim().toLowerCase()
          result = result.filter(
            (d) =>
              (d.name && d.name.toLowerCase().includes(kw)) ||
              (d.description && d.description.toLowerCase().includes(kw)),
          )
        }
        if (values.status) {
          result = result.filter((d) => d.status === values.status)
        }
        if (values.priority) {
          result = result.filter((d) => d.priority === values.priority)
        }
        if (values.category) {
          result = result.filter((d) => d.category === values.category)
        }
        if (values.dateRange && values.dateRange.length === 2) {
          const [start, end] = values.dateRange
          const startTime = start ? dayjs(start).startOf('day').valueOf() : null
          const endTime = end ? dayjs(end).endOf('day').valueOf() : null
          if (startTime != null && endTime != null) {
            result = result.filter((d) => {
              const t = new Date(d.createdAt).getTime()
              return t >= startTime && t <= endTime
            })
          }
        }
        setFilteredData(result)
        setPagination((prev) => ({
          ...prev,
          current: 1,
          total: result.length,
        }))
        setLoading(false)
      }, 300)
    },
    [tableData],
  )

  const handleResetFilters = useCallback(() => {
    setFilters({})
    setFilteredData(tableData)
    setPagination((prev) => ({
      ...prev,
      current: 1,
      total: tableData.length,
    }))
  }, [tableData])

  const handlePageChange = useCallback(
    (nextPag) => {
      setPagination((prev) => ({
        ...prev,
        current: nextPag.current,
        pageSize: nextPag.pageSize,
        total: filteredData.length,
      }))
    },
    [filteredData.length],
  )

  const handleOpenCreate = useCallback(() => {
    setEditingRecord(null)
    setModalVisible(true)
  }, [])

  const handleEdit = useCallback((record) => {
    setEditingRecord(record)
    setModalVisible(true)
  }, [])

  const handleModalOk = useCallback(
    (values) => {
      setModalLoading(true)
      setTimeout(() => {
        if (editingRecord) {
          setTableData((prev) =>
            prev.map((d) =>
              d.id === editingRecord.id
                ? { ...d, ...values, updatedAt: new Date().toISOString() }
                : d,
            ),
          )
          setFilteredData((prev) =>
            prev.map((d) =>
              d.id === editingRecord.id
                ? { ...d, ...values, updatedAt: new Date().toISOString() }
                : d,
            ),
          )
          message.success('更新成功')
        } else {
          const newRecord = {
            ...values,
            id: `id-${Date.now()}`,
            createdAt: values.createdAt || new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            tags: [],
          }
          setTableData((prev) => [newRecord, ...prev])
          setFilteredData((prev) => [newRecord, ...prev])
          setPagination((prev) => ({
            ...prev,
            total: prev.total + 1,
          }))
          message.success('创建成功')
        }
        setModalVisible(false)
        setEditingRecord(null)
        setModalLoading(false)
      }, 500)
    },
    [editingRecord],
  )

  const handleModalCancel = useCallback(() => {
    setModalVisible(false)
    setEditingRecord(null)
  }, [])

  const handleDelete = useCallback((record) => {
    Modal.confirm({
      title: '确认删除',
      content: `确定要删除「${record.name}」吗？`,
      okText: '删除',
      okType: 'danger',
      cancelText: '取消',
      onOk: () => {
        setTableData((prev) => prev.filter((d) => d.id !== record.id))
        setFilteredData((prev) => prev.filter((d) => d.id !== record.id))
        setPagination((prev) => ({ ...prev, total: prev.total - 1 }))
        message.success('已删除')
      },
    })
  }, [])

  const handleBatchDelete = useCallback(
    (ids) => {
      Modal.confirm({
        title: '批量删除',
        content: `确定要删除选中的 ${ids.length} 条记录吗？`,
        okText: '删除',
        okType: 'danger',
        cancelText: '取消',
        onOk: () => {
          setTableData((prev) => prev.filter((d) => !ids.includes(d.id)))
          setFilteredData((prev) => prev.filter((d) => !ids.includes(d.id)))
          setPagination((prev) => ({
            ...prev,
            total: prev.total - ids.length,
            current:
              currentPageData.length <= ids.length && prev.current > 1
                ? prev.current - 1
                : prev.current,
          }))
          message.success(`已删除 ${ids.length} 条`)
        },
      })
    },
    [currentPageData.length],
  )

  const tabItems = useMemo(
    () => [
      {
        key: 'list',
        label: '数据列表',
        children: (
          <>
            <div className={css.toolbar}>
              <Button type="primary" icon={<PlusOutlined />} onClick={handleOpenCreate}>
                新建
              </Button>
            </div>
            <FilterBar
              filters={filters}
              onSearch={handleSearch}
              onReset={handleResetFilters}
              loading={loading}
            />
            <DataTableSection
              dataSource={currentPageData}
              loading={loading}
              pagination={pagination}
              onPageChange={handlePageChange}
              onEdit={handleEdit}
              onDelete={handleDelete}
              onBatchDelete={handleBatchDelete}
            />
          </>
        ),
      },
      {
        key: 'form',
        label: '高级表单',
        children: <AdvancedFormTab />,
      },
      {
        key: 'overview',
        label: '概览',
        children: (
          <>
            <StatsCards dataSource={filteredData} />
            <SimpleChartPlaceholder dataSource={filteredData} />
            <StatusCountSummary dataSource={filteredData} />
            <OperationLogPanel dataSource={filteredData} maxItems={20} />
            <HelpCard />
          </>
        ),
      },
    ],
    [
      filters,
      loading,
      currentPageData,
      pagination,
      handleSearch,
      handleResetFilters,
      handlePageChange,
      handleEdit,
      handleDelete,
      handleBatchDelete,
      handleOpenCreate,
      filteredData,
    ],
  )

  return (
    <div className={css.demoPage}>
      <div className={css.header}>
        <h1 className={css.title}>Demo 仪表盘</h1>
        <p className={css.desc}>
          本页为功能演示：数据表格、筛选、分页、新建/编辑/删除、统计卡片与简易图表、高级表单。
        </p>
      </div>
      <Tabs defaultActiveKey="list" items={tabItems} className={css.mainTabs} />
      <CreateEditModal
        visible={modalVisible}
        initialValues={editingRecord}
        onOk={handleModalOk}
        onCancel={handleModalCancel}
        loading={modalLoading}
      />
    </div>
  )
}

export default DemoPage
export { DEMO_EXPORT_CONFIG }

import { delAgent, onOffAgent, queryMyJdosList, querySpacePage } from '@/api/agentManage'
import { getCatServerSum } from '@/api/home'
import SyncJodsModal from '@/components/SyncJdosModal/index.js'
import useAntdTable from '@/hooks/useAntdTable'
import RegisterDrawer from '@/pages/Register/index.js'
import { selectedSpaceAtom } from '@/store/common.js'
import { removeEmpty } from '@/utils/format.js'
import { ExclamationCircleOutlined } from '@ant-design/icons'
import { CopyButton } from '@jd/mcp-ui-components'
import {
  Button,
  Form,
  Input,
  message,
  Modal,
  Radio,
  Select,
  Space,
  Table,
  Tooltip,
  Typography,
  Tabs,
} from '@jd/jdesign-react'
import { useAtom } from 'jotai'
import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import styles from './index.less'
import { getUserInfo } from '@/api/common.js'
import UserInfoList from '@/components/UserInfoList/index.js';

const { Option } = Select
const { confirm } = Modal

const statusOptions = [
  { label: '上线', value: 1 },
  { label: '下线', value: 0 },
]

function buildList(list) {
  return list.map((ele) => {
    return {
      ...ele,
      actions: ['调试', '查看', '编辑', '删除'],
    }
  })
}

// 标签页配置
const tabItems = [
  {
    key: 'registered',
    label: '已注册',
  },
  // {
  //   key: 'applied',
  //   label: '已申请',
  // },
  {
    key: 'jdos',
    label: 'Jdos应用',
  },
]

const AgentManagement = () => {
  const [activeTab, setActiveTab] = useState('registered')
  const [selectedSpace, setSelectedSpace] = useAtom(selectedSpaceAtom)
  const [form] = Form.useForm()
  const SyncJodsModalRef = useRef(null)
  const RegisterDrawelRef = useRef(null)


  // 搜索和筛选
  const [catIdOptions, setCatIdOptions] = useState([])
  const [detailId, setDetailId] = useState('')
  const navigate = useNavigate()
  const [modal, contextHolder] = Modal.useModal()
  const [userInfoMap, setUserInfoMap] = useState({});
  const [userErps, setUserErps] = useState([]);

  //智能体分类
  const handleGetCatServerSum = async () => {
    try {
      const res = await getCatServerSum()
      if (res && res.length) {
        const list = res.map((item) => {
          return {
            label: item.catName,
            value: item.id,
          }
        })
        setCatIdOptions(list)
      } else {
        setCatIdOptions([])
      }
    } catch (error) {
      console.error('智能体分类获取失败', error)
      setCatIdOptions([])
    }
  }

  //表格数据获取
  const fetchTableData = async (pageParam) => {
    const formData = form.getFieldsValue()
    if (activeTab === 'registered') {
      const res = await querySpacePage({
        pageSize: pageParam.pageSize,
        page: pageParam.current,
        spaceId: selectedSpace?.id,
        ...removeEmpty(formData),
      })
      return {
        list: buildList(res.content),
        total: res.totalElements,
        size: res.size,
        current: res.page,
      }
    }

    if (activeTab === 'jdos') {
      const res = await queryMyJdosList({
        pageSize: pageParam.pageSize,
        page: pageParam.current,
        spaceId: selectedSpace?.id,
        name: formData.searchLike,
      })
      return {
        list: buildList(res.content),
        total: res.totalElements,
        size: res.size,
        current: res.page,
      }
    }
  }

  const {
    tableProps,
    search: { submit },
  } = useAntdTable(fetchTableData, { manual: true })


  // 切换空间 更新数据
  useEffect(() => {
    const formData = form.getFieldsValue()
    submit({
      pageSize: 20,
      page: 0,
      spaceId: selectedSpace?.id,
      name: formData.searchLike,
    })
  }, [selectedSpace]);


  useEffect(() => {
    handleGetCatServerSum()
  }, [])

  useEffect(() => {
    const dataSource = tableProps?.dataSource;
    if (!dataSource.length) {
      return
    }
    const userList = []
    dataSource.forEach(item => {
      let erps = [];
      if (item.contactErps) {
        erps = item.contactErps.includes(',') ? item.contactErps.split(',') : [item.contactErps];
      }
      userList.push(...erps);
      if (item.creator) {
        userList.push(...[item.creator]);
      }
    })
    setUserErps([...new Set(userList)]);
    getUserInfo({
      erpList: [...new Set(userList)],
    }).then(data => {
      const userMap = {}
      data?.forEach(item => {
        userMap[item.userName] = item
      })
      setUserInfoMap(userMap)
    })
  }, [tableProps?.dataSource])

  useEffect(() => {
    if (selectedSpace?.id) {
      submit()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedSpace?.id])

  // tab切换调用不同接口
  const handleTabChange = (activeKey) => {
    form.resetFields()
    setActiveTab(activeKey)
    submit()
  }

  // 表格列定义
  const columns = [
    {
      title: '智能体名称',
      dataIndex: 'name',
      key: 'name',
      fixed: 'left',
      width: 180,
      render: (text, record) => (
        <>
          <span style={{ marginBottom: '0px' }}>{text}</span> <br />
          <span className={styles.appId} style={{ color: '#8c8c8c', fontSize: '12px' }}>
              <span className={styles.appIdCon}>AppID: {record.appId}</span>
              <CopyButton content={record.appId || ''} />
          </span>
        </>
      ),
    },
    {
      title: '智能体描述',
      dataIndex: 'description',
      key: 'description',
      ellipsis: true,
      width: 200,
      render: (text) => (
        <Tooltip title={text} placement="topLeft">
          {text}
        </Tooltip>
      ),
    },
    {
      title: '智能体分类',
      dataIndex: 'catId',
      width: 120,
      key: 'catId',
      render: (text) => {
        const newText = catIdOptions.find((item) => item.value === text)
        return newText?.label
      },
    },
    {
      title: '调用关系',
      dataIndex: 'relation',
      width: 120,
      key: 'relation',
      render: (text, record) => (
        <Link to={`/work/callRelation/${record.id}?app=1&name=${record.name}`}>
          <Button type='link'>
            查看调用关系
          </Button>
        </Link>
      ),
    },
    {
      title: '联系人',
      dataIndex: 'contactErps',
      width: 200,
      key: 'contactErps',
      render: (text) => <UserInfoList list={userErps.map((item) => {
        return userInfoMap[item] || {}
      })} />
    },
    {
      title: '上线状态',
      dataIndex: 'onlineFlag',
      width: 150,
      key: 'onlineFlag',
      render: (text, record) => (
        <Radio.Group
          options={statusOptions}
          onChange={(e) => statusChange(e, record.id)}
          value={text}
          optionType="button"
          buttonStyle="solid"
          size="small"
        />
      ),
    },
    {
      title: '最近编辑',
      dataIndex: 'modifyTime',
      key: 'modifyTime',
      width: 180,
    },
    {
      title: '操作',
      dataIndex: 'actions',
      key: 'actions',
      fixed: 'right',
      width: 180,
      render: (actions, record) => (
        <div className={styles.tableActionsCell}>
          {(actions || []).map((action) => (
            <Button
              key={action}
              variant={'link'}
              type='link'
              color={action === '删除' ? 'danger' : 'primary'}
              size="small"
              disabled={action === '调试' ? true : false}
              onClick={() => handleOperation(action, record)}
            >
              {action}
            </Button>
          ))}
        </div>
      ),
    },
  ]

  // 表格列定义
  const jdosColumns = [
    {
      title: 'Jdos应用名',
      dataIndex: 'name',
      key: 'name',
      width: 300,
      render: (text, record) => (
        <span
          className={styles.tableCellCenter}
          style={{
            flexDirection: 'column',
            alignItems: 'flex-start',
          }}
        >
          <span style={{ marginBottom: '0px', color: '#262626' }}>
            {text}
          </span><br />
          <Typography.Text type="secondary" style={{ fontSize: 12 }}>
            AppID: {record.appId} <CopyButton content={record.appId || ''} />
          </Typography.Text>
        </span>
      ),
    },
    {
      title: '调用关系',
      dataIndex: 'relation',
      width: 120,
      key: 'relation',
      render: (text, record) => (
        <div className={styles.tableCellCenter}>
          <Link
            to={`/work/callRelation/${record.id}?app=2&appId=${record.appId}&token=${record.token}&name=${record.name}`}
          >
            <Button type='link'>
              查看调用关系
            </Button>
          </Link>
        </div>
      ),
    },
    {
      title: '创建人ERP',
      dataIndex: 'creator',
      width: 180,
      key: 'creator',
      render: (text) => <UserInfoList list={userErps.map((item) => {
        return userInfoMap[item] || {}
      })} />
    },
    {
      title: '创建时间',
      dataIndex: 'createTime',
      key: 'createTime',
      width: 180,
    },
  ]

  // 操作功能
  const handleOperation = (action, record) => {
    if (action === '编辑') {
      setDetailId(record.id)
      // 跳转到编辑页面
      navigate(`/work/agent/edit/${record?.id}`)
    }
    if (action === '查看') {
      navigate(`/work/agent/detail/${record.id}`)
    }
    if (action === '删除') {
      confirm({
        title: '删除',
        content: '确定删除当前智能体?',
        onOk: async () => await handleDeleteCurrent(record.id),
      })
    }
  }

  // 删除
  const handleDeleteCurrent = async (id) => {
    try {
      const res = await delAgent({
        agentId: id,
      })
      message.success('删除成功')
      handleTableRefresh()
    } catch (error) {
      console.error(error)
    } finally {
    }
  }

  // 上下线
  const handleOnOffline = async (checked, id) => {
    try {
      const res = await onOffAgent({
        agentId: id,
        onlineFlag: checked,
      })
      if (res || res === null) {
        message.success(`${checked === 1 ? '上线' : '下线'}成功`)
        handleTableRefresh()
      }
    } catch (error) {
      console.error(error)
    } finally {
    }
  }

  const statusChange = (e, id) => {
    const newValue = e.target.value
    confirm({
      title: '确认',
      content: `确定${newValue === 1 ? '上线' : '下线'}当前智能体?`,
      onOk: () => {
        handleOnOffline(newValue, id)
      },
    })
  }

  // 列表刷新
  const handleTableRefresh = () => {
    submit({
      pageNum: 1,
      pageSize: 20,
    })
  }

  // 同步Jdos应用
  const handleSyncApps = () => {
    SyncJodsModalRef.current.changeOpen(true)
  }

  return (
    <div className={`${styles.agent}`}>
      {/* <div className={total.workTitle}>Agent管理</div> */}
      <Tabs
        defaultActiveKey="registered"
        size="small"
        items={tabItems}
        onChange={handleTabChange}
      />
      {/* 选项卡 */}
      {/* 搜索与筛选 */}
      <div className={styles.search}>
        <Form form={form} layout="inline" name="control-res">
          <Form.Item name="searchLike" label="智能体">
            <Input
              placeholder="请输入智能体名称或描述"
              style={{ width: 200 }}
               
              onBlur={() => submit()}
              // 开启 allowClear 会出现输入框输入第一个字符后失去焦点的问题
              // allowClear
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  submit()
                }
              }}
            />
          </Form.Item>
          {activeTab === 'registered' && (
            <>
              <Form.Item name="onlineFlag" label="上线状态">
                <Select
                  placeholder="全部状态"
                  style={{ width: 200 }}
                  allowClear
                  onChange={() => submit()}
                >
                  <Option value="1">上线</Option>
                  <Option value="0">下线</Option>
                </Select>
              </Form.Item>
              <Form.Item name="catId" label="智能体分类">
                <Select
                  placeholder="全部分类"
                  allowClear
                  style={{ width: 200 }}
                  onChange={() => submit()}
                  options={catIdOptions}
                  popupMatchSelectWidth={false}
                />
              </Form.Item>
            </>
          )}
        </Form>
        {activeTab === 'registered' ? (
          <> </>
        ) : (
          <Button type="primary" onClick={handleSyncApps} style={{ background: '#303030' }}>
            + 同步Jdos应用
          </Button>
        )}
      </div>
      {/* 表格 */}
      <Table
        columns={activeTab === 'registered' ? columns : jdosColumns}
        rowKey="id"
        size="middle"
        scroll={activeTab === 'registered' ? { x: 1300 } : null}
        {...tableProps}
        pagination={{
          ...tableProps.pagination,
        }}
      />
      {/* 注册编辑 抽屉 */}
      <RegisterDrawer id={detailId} onOk={handleTableRefresh} ref={RegisterDrawelRef} />
      {/* 同步弹窗 */}
      <SyncJodsModal onOk={handleTableRefresh} ref={SyncJodsModalRef} />
      {contextHolder}
    </div>
  )
}

export default AgentManagement

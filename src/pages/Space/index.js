import { useState, useMemo, useCallback, useEffect, useRef } from 'react'
import { Table, Button, Select, Space, Tabs, Popconfirm, message, Modal } from '@jd/jdesign-react'
import { useParams, useNavigate } from 'react-router-dom'
import { useAtom } from 'jotai'
import { EditOutlined, PlusOutlined, CloseCircleOutlined,UserGroupFilled } from '@jd/jdesign-icons-react'
import dayjs from 'dayjs'
import useAntdTable from '@/hooks/useAntdTable'
import TeamSpace from './components/TeamSpace'
import { userInfoAtom, spaceListAtom, selectedSpaceAtom, hasManagePermissionAtom } from '@/store/common'
import { CopyButton } from '@jd/mcp-ui-components'
import { ROLE_OPTIONS, mapRole } from '@/config/common'
import styles from './index.less'
import stylesAddRong from './components/AddMember/index.less'
import AddMember from './components/AddMember'
import MigrationSpace from './components/MigrationSpace'
import { querySpaceMember, addSpaceMember, deleteSpaceMember, editSpaceMember } from '@/api/space'
import { getUserInfo, getSpaceList } from '@/api/common.js'
import { spaceDetail } from '@/api/space'
import ContentIcon from '@/assets/content.svg'
import Frame1Icon from '@/assets/Frame1.svg'

const { Option } = Select

export default function SpaceManagement() {
  const [spaceInfo, setSpaceInfo] = useState(null)
  const [activeTab, setActiveTab] = useState('member')
  const { spaceId } = useParams()
  const [userInfoStore] = useAtom(userInfoAtom)
  const [spaceListStore, setSpaceListStore] = useAtom(spaceListAtom)
  const [selectedSpace, setSelectedSpace] = useAtom(selectedSpaceAtom)
  const [hasManagePermission] = useAtom(hasManagePermissionAtom)
  const navigate = useNavigate()
  const TeamSpaceRef = useRef(null)
  const [showModal, setShowModal] = useState(false)
  const [currentUserInfo, setCurrentUserInfo] = useState(null)

  // 获取空间详情
  const fetchSpaceDetail = useCallback(async (spaceId) => {
    try {
      const res = await spaceDetail({ spaceId })
      setSpaceInfo(res)
    } catch (error) {
      console.error(error)
    }
  }, [])

  useEffect(() => {
    if (spaceId) {
      fetchSpaceDetail(spaceId)
    }
  }, [spaceId])

  const {
    tableProps,
    search: { submit },
  } = useAntdTable(
    async ({ current, pageSize }, formData) => {
      const res = await querySpaceMember({
        spaceId,
        size: pageSize,
        page: current,
        ...formData,
      })
      const next = (res.content || []).map((ele) => ele.erp)
      if (!next.length) return
      const users = await getUserInfo({
        erpList: next,
      })
      const mapUsers = users.reduce((pre, cur) => {
        pre[cur.userName] = cur
        return pre
      }, {})

      return {
        list: (res.content || []).map((ele, idx) => {
          if (mapUsers[ele.erp] && Object.keys(mapUsers[ele.erp]).length > 1) {
            ele.userInfo = mapUsers[ele.erp]
          }
          return ele
        }),
        total: res.totalElements,
        size: pageSize,
        current: res.page,
      }
    },
    { manual: true },
  )

  useEffect(() => {
    if (spaceId && activeTab === 'member') {
      submit({
        spaceId,
        isInit: true,
      })
    }
  }, [spaceId, activeTab])

  // 获取当前登录人在空间中的信息
  const fetchCurrentUserInfo = useCallback(async () => {
    if (!spaceId || !userInfoStore?.userName) return
    try {
      const res = await querySpaceMember({
        spaceId,
        query: userInfoStore.userName,
        size: 1,
        page: 1,
      })
      if (res?.content && res.content.length > 0) {
        setCurrentUserInfo(res.content[0])
      } else {
        setCurrentUserInfo(null)
      }
    } catch (error) {
      console.error(error)
      setCurrentUserInfo(null)
    }
  }, [spaceId, userInfoStore?.userName])

  useEffect(() => {
    if (spaceId && userInfoStore?.userName) {
      fetchCurrentUserInfo()
    }
  }, [spaceId, userInfoStore?.userName, fetchCurrentUserInfo])

  // 当前用户在空间中的信息及权限
  const { authorized, canEditSpace } = useMemo(() => {
    const current = currentUserInfo || {}
    const userType = current.userType
    
    // 如果有超级管理员权限
    if (hasManagePermission) {
      // 先检查是否是空间所有者
      if (userType === 2) {
        // 是空间所有者，保持原有逻辑
        return {
          authorized: true,
          canEditSpace: true,
        }
      } else {
        // 不是空间所有者，直接视为管理员
        return {
          authorized: true,
          canEditSpace: false,
        }
      }
    }
    
    // 没有超级管理员权限，使用原有逻辑
    return {
      // 是否有成员管理权限：0 管理员、2 所有者
      authorized: [0, 2].includes(userType),
      // 是否为所有者，用于控制"编辑空间"按钮
      canEditSpace: userType === 2,
    }
  }, [currentUserInfo, hasManagePermission])
  const addSpaceMemberFn = useCallback(
    async (rightUser) => {
      try {
        const res = await addSpaceMember({
          spaceId,
          mcpTeamSpaceAddUserReqList: rightUser.map((item) => {
            return {
              ...item,
              userInfo: undefined,
            }
          }),
        })
        const { opStatus, failureList } = res
        // 0 全队 2 全错 1部分错
        if (opStatus === 0) {
          message.success('添加成功')
          submit({
            spaceId,
            isInit: true,
          })
        } else {
          const errorText = failureList.map((item) => item.erp).join(', ')
          Modal.warning({
            title: '提示',
            width: 500,
            content: (
              <div>
                <div className={stylesAddRong.wrongUser}>
                  <CloseCircleOutlined
                    style={{ color: '#ff4d4f', fontSize: '18px', marginRight: '6px' }}
                  />
                  以下{failureList.length}个账号添加失败，请重新输入。
                </div>
                <div className={stylesAddRong.wrongUserUserName}>
                  {errorText} <CopyButton content={errorText} />
                </div>
              </div>
            ),
          })
        }
        submit({
          spaceId,
          isInit: true,
        })
      } catch (error) {
        console.error(error)
      }
    },
    [spaceId, submit],
  )
  const fetchList = useCallback(() => {
    submit({
      spaceId,
      isInit: true,
    })
    fetchCurrentUserInfo()
  }, [spaceId, submit, fetchCurrentUserInfo])

  // 处理角色变更
  const handleRoleChange = useCallback(
    async (record, newRole) => {
      try {
        await editSpaceMember({
          spaceId,
          erp: record.erp,
          userType: newRole,
        })
        submit({
          spaceId,
          isInit: true,
        })
        // 如果变更的是当前用户，更新当前用户信息
        if (record.erp === userInfoStore?.userName) {
          fetchCurrentUserInfo()
        }
      } catch (error) {
        console.error(error)
      }
    },
    [spaceId, submit, userInfoStore?.userName, fetchCurrentUserInfo],
  )

  const columns = useMemo(() => {
    return [
      {
        title: '姓名',
        dataIndex: 'name',
        key: 'name',
        width: 200,
        render: (value, row) => {
          return (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                padding: '5px 0',
                minHeight: '32px',
              }}
            >
              <div
                style={{ width: 24, height: 24, backgroundColor: '#87d068', borderRadius: '50%' }}
              >
                <img
                  style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }}
                  src={
                    row.userInfo?.headImg ||
                    'https://storage.jd.com/hub-static/images/default-avatar.png'
                  }
                  alt=""
                />
              </div>
              <span>{value || row.userInfo.realName}</span>
            </div>
          )
        },
      },
      {
        title: '所属部门',
        dataIndex: 'organizationFullName',
        key: 'organizationFullName',
        ellipsis: true,
      },
      {
        title: '角色',
        dataIndex: 'userType',
        key: 'userType',
        width: 250,
        render: (text, record) => {
          if (record.userType === 2) {
            return (
              <Space>
                <span>所有者</span>
              </Space>
            )
          }
          return (
            <Select
              value={text}
              disabled={!authorized}
              style={{ width: 100 }}
              onChange={(value) => handleRoleChange(record, value)}
            >
              {ROLE_OPTIONS.map((option) => (
                <Option key={option.value} value={option.value}>
                  {option.label}
                </Option>
              ))}
            </Select>
          )
        },
      },
      {
        title: '加入时间',
        dataIndex: 'createTime',
        key: 'createTime',
        width: 200,
        render(value) {
          return dayjs(value).format('YYYY-MM-DD HH:mm:ss')
        },
      },
      {
        title: '操作',
        key: 'operate',
        width: 150,
        render: (val, row) => {
          // 1）如果当前用户是所有者，对自己的那一行展示“移交空间”入口
          if (canEditSpace && row.erp === userInfoStore.userName) {
            return <MigrationSpace fetchList={fetchList} />
          }
          // 2）如果当前用户不是拥有者，但这一行是“自己”，展示“退出”按钮
          if (!canEditSpace && row.erp === userInfoStore.userName) {
            return (
              <Popconfirm
                title="您确定要退出空间吗？"
                onConfirm={async () => {
                  try {
                    await deleteSpaceMember({
                      spaceId,
                      userList: [row.erp],
                    })
                    // 退出空间后，重新获取空间列表，选中第一个空间并跳转到首页
                    const res = await getSpaceList()
                    const formattedList =
                      res.map((item) => ({
                        ...item,
                        label: item.name,
                        value: item.id,
                      })) || []
                    setSpaceListStore(formattedList)
                    if (formattedList.length) {
                      setSelectedSpace(formattedList[0])
                    } else {
                      setSelectedSpace(null)
                    }
                    navigate('/work/home')
                  } catch (error) {
                    console.error(error)
                  }
                }}
                okText="确定"
                cancelText="取消"
              >
                <Button type="link">退出</Button>
              </Popconfirm>
            )
          }

          // 3）有成员管理权限，并且该行不是所有者，展示“删除”按钮
          if (authorized && row.userType !== 2) {
            return (
              <Popconfirm
                title="您确定要删除该成员吗？"
                onConfirm={async () => {
                  try {
                    await deleteSpaceMember({
                      spaceId,
                      userList: [row.erp],
                    })
                    submit({
                      spaceId,
                      isInit: true,
                    })
                    message.success('删除成功')
                  } catch (error) {
                    console.error(error)
                  }
                }}
                okText="确定"
                cancelText="取消"
              >
                <Button type="link">删除</Button>
              </Popconfirm>
            )
          }
          // 4）其它情况（比如普通成员看别的成员、所有者那一行）不展示操作
          return <span>-</span>
        },
      },
    ]
  }, [
    authorized,
    canEditSpace,
    userInfoStore,
    spaceId,
    submit,
    spaceListStore,
    setSpaceListStore,
    navigate,
    setSelectedSpace,
    fetchList,
    handleRoleChange,
  ])

  return (
    <div className={styles['space-management-container']}>
      {/* 顶部标题和编辑按钮 */}
      <div className={styles['top-header']}>空间管理</div>

      {/* 空间信息区域 */}
      {spaceInfo && (
        <div className={styles['space-info']}>
          <div className={styles['space-avatar']} style={{ backgroundColor: spaceInfo?.icon ? '#fff' : 'rgba(55, 104, 250, 1)' }}>
            {spaceInfo?.icon ? (
              <img src={spaceInfo.icon} alt="space-avatar" />
            ) : (
              <img 
                src={spaceInfo?.type === 0 ? ContentIcon : Frame1Icon} 
                alt="space-avatar" 
              />
            )}
          </div>
          <div className={styles['space-detail']}>
            <div className={styles['space-name-row']}>
              <h2 className={styles['space-name']}>{spaceInfo.name}</h2>
              {canEditSpace && (
                <>
                  <div className={styles['space-name-interval']}></div>
                  <span
                    className={styles['space-name-edit']}
                    onClick={() => TeamSpaceRef.current?.changeOpen?.(true)}
                  >
                    <EditOutlined />
                  </span>
                </>
              )}
            </div>
            <div className={styles['space-role']}>
              <span>
                {(() => {
                  // 如果是个人空间（type === 0）且当前登录人是创建者，显示"所有者"
                  if (spaceInfo?.type === 0 && spaceInfo?.erp === userInfoStore?.userName) {
                    return '所有者'
                  }
                  // 否则使用原有逻辑
                  return mapRole[currentUserInfo?.userType] || '-'
                })()}
              </span>
            </div>
          </div>
        </div>
      )}
      <div className={styles['space-info-line']}></div>
      <div className={styles['space-tabs']}>
        {/* <Tabs
          hideAdd
          activeKey={activeTab}
          onChange={setActiveTab}
          type="block"
          size="small"
          items={[
            {
              key: 'member',
              label: '成员管理',
            },
            // {
            //   key: 'record',
            //   label: '操作记录',
            // },
          ]}
        /> */}
        <div className={styles['space-tabs-item']}>
          成员管理
        </div>
        {authorized && (
          <Button
            icon={<PlusOutlined />}
            size="small"
            onClick={() => {
              setShowModal(true)
            }}
            type="primary"
          >
            添加成员
          </Button>
        )}
      </div>
      {activeTab === 'member' && (
        <div className={styles['member-management']}>
          {/* 成员列表表格 */}
          <Table rowKey="erp" columns={columns} {...tableProps} size="middle" />
        </div>
      )}

      <TeamSpace ref={TeamSpaceRef} id={spaceId} onEditSuccess={fetchSpaceDetail} />
      <AddMember showModal={showModal} setShowModal={setShowModal} onChange={addSpaceMemberFn} />
    </div>
  )
}

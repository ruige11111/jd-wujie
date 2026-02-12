import React, { useState, useEffect, useMemo } from 'react'
import { Input, Button, Select, Breadcrumb, Card, message } from 'antd'
import { SearchOutlined } from '@ant-design/icons'
import { useNavigate } from 'react-router-dom'
import { getSuperManagerSpaceList, setUserLatestSpace } from '@/api/common'
import { useAtom } from 'jotai'
import { spaceListAtom, selectedSpaceAtom } from '@/store/common'
import dayjs from 'dayjs'
import ContentIcon from '@/assets/content.svg'
import Frame1Icon from '@/assets/Frame1.svg'
import styles from './index.less'
const { Option } = Select

export default function TeamSpaceManagement() {
  const navigate = useNavigate()
  const [spaceList, setSpaceList] = useState([])
  const [searchText, setSearchText] = useState('')
  const [sortBy, setSortBy] = useState('createTime')
  const [loading, setLoading] = useState(false)
  const [spaceListStore, setSpaceListStore] = useAtom(spaceListAtom)
  const [selectedSpace, setSelectedSpace] = useAtom(selectedSpaceAtom)

  // 分页相关状态
  const [pagination, setPagination] = useState({
    page: 1,
    size: 10000,
    totalElements: 0,
    totalPage: 0,
    offset: 0,
  })

  // 获取空间列表
  const fetchSpaceList = async (params = {}) => {
    setLoading(true)
    try {
      // 构建请求参数（根据API文档，必填参数：page, size, totalElements, totalPage, offset）
      const requestParams = {
        page: params.page ?? pagination.page,
        size: params.size ?? pagination.size,
        totalElements: params.totalElements ?? pagination.totalElements,
        totalPage: params.totalPage ?? pagination.totalPage,
        offset: params.offset ?? pagination.offset,
        type: 1,
        // 可选参数
        ...(searchText && { keyword: searchText }),
      }

      const res = await getSuperManagerSpaceList(requestParams)

      // 处理响应数据，如果返回的是分页对象，从content中获取列表
      const dataList = res?.content || []
      const formattedList = dataList.map((item) => ({
        ...item,
        label: item.name,
        value: item.id,
        // 如果API返回的数据包含这些字段，直接使用；否则使用默认值
        status: item.status,
        memberCount: item.memberCount || item.memberNum || 0,
        progress: item.progress || 0,
        owner: item.owner || item.ownerName || item.ownerName || '负责人',
        createTime: item.createTime || item.createAt || item.createTime || new Date().toISOString(),
        isFavorite: item.isFavorite || false,
      }))

      setSpaceList(formattedList)

      // 更新分页信息（如果响应中包含分页信息）
      if (res?.totalElements !== undefined) {
        setPagination((prev) => ({
          ...prev,
          page: params.page ?? prev.page,
          size: params.size ?? prev.size,
          totalElements: res.totalElements,
          totalPage: res.totalPage ?? prev.totalPage,
          offset: res.offset ?? prev.offset,
        }))
      }
    } catch (error) {
      message.error('获取空间列表失败')
    } finally {
      setLoading(false)
    }
  }

  // 当搜索文本变化时，重新获取数据（排除首次加载）
  useEffect(() => {
    const timer = setTimeout(() => {
      setPagination((prev) => ({ ...prev, page: 1, offset: 0 }))
      fetchSpaceList({ page: 1, offset: 0 })
    }, 300) // 防抖处理

    return () => clearTimeout(timer)
  }, [searchText])

  // 过滤和排序后的列表
  const filteredList = useMemo(() => {
    let list = [...spaceList]
    // 排序
    list.sort((a, b) => {
      if (sortBy === 'createTime') {
        const timeA = new Date(a.createTime || 0).getTime()
        const timeB = new Date(b.createTime || 0).getTime()
        return timeB - timeA
      } else if (sortBy === 'name') {
        return (a.name || '').localeCompare(b.name || '')
      }
      return 0
    })

    return list
  }, [spaceList, sortBy])


  // 进入空间
  const handleEnterSpace = (space) => {
    // 如果空间不存在于列表中，则添加
    const isSpaceExists = spaceListStore.some((item) => item.id === space.id)
    if (!isSpaceExists) {
      setSpaceListStore([
        ...spaceListStore,
        {
          ...space,
          label: space.name,
          value: space.id,
        },
      ])
    } else {
      // 更新用户最近访问的空间
      setUserLatestSpace({ spaceId: space.id })
    }
    // 设置当前选中的空间
    setSelectedSpace(space)

    // 导航到空间页面
    navigate(`/work/space/${space.id}`)
  }

  return (
    <div className={styles.container}>
      {/* 头部区域 */}
      <div>
        <div className={styles.headerTop}>
          <Breadcrumb items={[{ title: '控制台' }, { title: '团队空间' }]} />
        </div>

        {/* 搜索栏 */}
        <div className={styles.searchBar}>
          <Input
            placeholder="搜索项目空间名称、负责人姓名..."
            prefix={<SearchOutlined />}
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            allowClear
            style={{ width: 400 }}
          />
        </div>

        {/* 筛选和排序 */}
        <div className={styles.toolbar}>
          <div className={styles.toolbarLeft}></div>
          <div className={styles.toolbarRight}>
            <span className={styles.sortLabel}>排序:</span>
            <Select value={sortBy} onChange={setSortBy} style={{ width: 120, marginRight: 16 }}>
              <Option value="createTime">创建时间</Option>
              <Option value="name">名称</Option>
            </Select>
            <span className={styles.count}>共 {filteredList.length} 个项目空间</span>
          </div>
        </div>
      </div>

      {/* 内容区域 */}
      <div className={styles.content}>
        {loading ? (
          <div className={styles.loading}>加载中...</div>
        ) : filteredList.length === 0 ? (
          <div className={styles.empty}>暂无数据</div>
        ) : (
          <div className={`${styles.listWrapper} ${styles.gridView}`}>
            {filteredList.map((space) => (
              <Card key={space.id} className={styles.spaceCard} hoverable>
                <div className={styles.cardContent}>
                  <div className={styles.cardHeader}>
                    <div className={styles.cardIcon}>
                      {space.icon ? (
                        <img src={space.icon} alt={space.name} />
                      ) : (
                        <img src={space.type === 0 ? ContentIcon : Frame1Icon} alt={space.name} />
                      )}
                    </div>
                  </div>
                  <div className={styles.cardTitle}>{space.name}</div>
                  <div className={styles.cardDesc}>{space.description}</div>
                  <div className={styles.cardFooter}>
                    <div className={styles.footerRow}>
                      <span className={styles.footerLabel}>创建人:</span>
                      <span className={styles.footerValue}>{space.creator}</span>
                    </div>
                    <div className={styles.footerRow}>
                      <span className={styles.footerLabel}>创建时间:</span>
                      <span className={styles.footerValue}>
                        {space.createTime ? dayjs(space.createTime).format('MM/DD') : '--'}
                      </span>
                    </div>
                  </div>
                  {/* 悬停时显示的操作区域 */}
                  <div className={styles.cardHoverActions}>
                    <Button
                      type="primary"
                      className={styles.enterButton}
                      onClick={() => handleEnterSpace(space)}
                    >
                      → 进入空间
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

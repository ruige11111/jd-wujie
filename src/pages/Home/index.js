import React, { useCallback, useEffect, useMemo, useState, useRef } from 'react'
import { Button } from 'antd'
import { useAtom } from 'jotai'
import { useLocation } from 'react-router-dom'
import Search from './components/Search'
import Filter from './components/Filter'
import List from './components/List'
import RegisterDrawer from '../Register'
import { getSearchServerPage } from '@/api/home'
import {
  catListAtom,
  activeKeyAtom,
  catCurIndexAtom,
  keyWordAtom,
  searchObj,
  curPageAtom,
  spaceTypeAtom,
} from '@/store/home.js'

import css from './index.less'

function Home(props) {
  const location = useLocation()

  const [list, setList] = useState([])
  const [keyWordStore, setKeyWordStore] = useAtom(keyWordAtom)
  const [curPageStore, setCurPageStore] = useAtom(curPageAtom)
  const [loading, setLoading] = useState(true)
  const [catListStore] = useAtom(catListAtom)
  const [activeKeyStore, setActiveKeyStore] = useAtom(activeKeyAtom)
  const [catCurIndexStore, setCatCurIndexStore] = useAtom(catCurIndexAtom)
  // 空间分类
  const [spaceTypeStore, setSpaceTypeStore] = useAtom(spaceTypeAtom)

  const [pageData, setPageData] = useState({})
  const [isRefresh, setIsRefresh] = useState(false)

  const RegisterDrawelRef = useRef(null)

  const pageSize = useMemo(() => {
    return window.innerWidth <= 1800 ? 21 : 20
  }, [])

  const fetchGetSearchServerPage = useCallback(
    async (params, isFilter) => {
      if (params.page) {
        setCurPageStore(params.page)
      }

      setLoading(true)
      try {
        const res = await getSearchServerPage({
          // 搜索词
          searchLike: keyWordStore,
          // 服务类型
          protocolType: activeKeyStore === 'all' ? undefined : activeKeyStore,
          // 每页大小
          pageSize: pageSize,
          // 当前页
          page: curPageStore,
          //左侧分类
          catId: catCurIndexStore === 0 ? undefined : catCurIndexStore,
          // 空间分类
          spaceIds: spaceTypeStore === 0 ? undefined : [spaceTypeStore],
          ...params,
        })
        setList(res.content || [])
        setPageData(res)
      } catch (error) {
        console.error(error)
      } finally {
        setLoading(false)
      }
    },
    [keyWordStore, activeKeyStore, spaceTypeStore, curPageStore, catCurIndexStore],
  )

  const onSearch = useCallback(
    ({ value }) => {
      setActiveKeyStore('all')
      setCatCurIndexStore(0)
      fetchGetSearchServerPage({
        page: 1,
        pageSize,
        searchLike: value,
        catId: undefined,
      })
    },
    [keyWordStore, pageSize, fetchGetSearchServerPage, activeKeyStore, catCurIndexStore],
  )

  useEffect(() => {
    searchObj.onSearch = onSearch
  }, [onSearch, fetchGetSearchServerPage, activeKeyStore, catCurIndexStore])

  const onFilter = useCallback(
    (id) => {
      fetchGetSearchServerPage(
        {
          catId: id === 0 ? undefined : id,
          page: 1,
          pageSize,
        },
        true,
      )
    },
    [pageSize, activeKeyStore, keyWordStore, fetchGetSearchServerPage],
  )

  useEffect(() => {
    // 首次请求全部数据
    fetchGetSearchServerPage({
      page: 1,
      pageSize,
    })
  }, [pageSize, isRefresh])

  // 打开注册
  const handleShowRegisterDrawer = () => {
    RegisterDrawelRef.current.changeOpen(true)
  }

  // 页面list刷新
  const handleListRefresh = (data) => {
    setIsRefresh(data)
  }

  return (
    <div className={css['mcp-wrapper']}>
      <div className={css['mcp-wrapper-bac']}></div>
      <div className={css.headerWrapper}>
        <div className={css['mcp-wrapper-header']}>
          <h2 className={css['mcp-title']}>
            <div style={{ fontSize: '30px' }}>轻松发现，自由创造，一键分享</div>
            <span className={css['mcp-server']}>
              <span>Oxygen</span> Agent Plaza
            </span>
          </h2>
          <Search placeholder="检索你需要的服务" onSearch={onSearch} />
        </div>
        <div className={css['register-wrapper']}>
          <Button
            type="primary"
            onClick={handleShowRegisterDrawer}
            style={{ background: '#303030', width: '100%' }}
          >
            注册新智能体
          </Button>
        </div>
      </div>
      <div className={css['content-wrapper']}>
        <Filter onFilter={onFilter} total={1390} />
        <List
          list={list}
          totalPage={pageData.totalElements}
          loading={loading}
          fetchNextPage={fetchGetSearchServerPage}
        />
      </div>
      <RegisterDrawer onOk={handleListRefresh} ref={RegisterDrawelRef} />
    </div>
  )
}

export default React.memo(Home)

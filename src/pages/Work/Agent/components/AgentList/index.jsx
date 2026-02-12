import { getSearchServerPage } from '@/api/home'
import Loading from '@/components/Loading'
import {
  agentCategoryAtom,
  protocolsAtom,
  searchLikeAtom,
  searchObj,
} from '@/store/agentSquare.js'
import { selectedSpaceAtom } from '@/store/common'

import { curPageAtom } from '@/store/home.js'
import { ProEmpty } from '@jd/jdesign-react-pro'
import { Pagination } from '@jd/jdesign-react'
import classNames from 'classnames'
import { useAtom } from 'jotai'
import { useCallback, useEffect, useState } from 'react'

import AgentCard from './components/AgentCard/index.jsx'
import { getUserInfo } from '@/api/common.js'
import css from './index.less'

// 用于存储人资信息 hash map 数据结构 提供 智能体卡片组件展示人资信息
let userMapTemp = {};

const AgentList = (props) => {
  const { applyRef } = props

  const [curPageStore, setCurPageStore] = useAtom(curPageAtom)
  const [pageSize, setPageSize] = useState(20)
  const [list, setList] = useState([])
  const [loading, setLoading] = useState(true)

  // 当前协议类型
  const [protocols, setProtocols] = useAtom(protocolsAtom)
  // 当前选中的智能体分类
  const [agentCategory, setAgentCategory] = useAtom(agentCategoryAtom)
  // 搜索词
  const [searchLike] = useAtom(searchLikeAtom)
  // 空间分类
  const [selectedSpace] = useAtom(selectedSpaceAtom)
  const [pageData, setPageData] = useState({})
  // 存储人资信息 hash map 数据结构 提供 智能体卡片组件展示人资信息
  const [userInfoMap, setUserInfoMap] = useState({})
  const [isRefresh] = useState(false)

  const getContactErpsObj = useCallback((agents) => {
    return agents.reduce((acc, cur) => {
      if(cur.contactErps) {
        cur.contactErps.split(',')?.forEach(user => {
          acc[user] = user;
        });
      }
      return acc;
    }, {});
  }, []);

  const fetchGetSearchServerPage = useCallback(
    async (params, isFilter) => {
      if (params?.page) {
        setCurPageStore(params.page)
      }

      setLoading(true)
      try {
        const res = await getSearchServerPage({
          // 搜索词
          searchLike: searchLike,
          // 服务类型
          protocolType: protocols === 'all' ? undefined : protocols,
          // 每页大小
          pageSize: pageSize,
          // 当前页
          page: curPageStore,
          //左侧分类
          catId: agentCategory === 0 ? undefined : agentCategory,
          // 空间分类
          // spaceId: selectedSpace?.id,
          ...params,
        }).then((res) =>{

          const mapUsers = getContactErpsObj(res.content || []);
          if (Object.keys(mapUsers).length) {
            getUserInfo({
              erpList: Object.keys(mapUsers),
            }).then((users) => {
              (users || []).forEach(ele => userMapTemp[ele.userName] = ele);
  
              setUserInfoMap({...userMapTemp});
            })
          }
          setList((res.content || []))
          setPageData(res)
        })

      } catch (error) {
        console.error(error)
      } finally {
        setLoading(false)
      }
    },
    [searchLike, protocols, selectedSpace,
      getContactErpsObj,
      curPageStore, agentCategory],
  )

  const onSearch = useCallback(
    ({ value }) => {
      setProtocols('all')
      setAgentCategory(0)
      fetchGetSearchServerPage({
        page: 1,
        pageSize,
        searchLike: value,
        catId: undefined,
      })
    },
    [searchLike, pageSize, fetchGetSearchServerPage, protocols, agentCategory],
  )

  useEffect(() => {
    return () => {
      userMapTemp = {};
    }
  }, []);

  useEffect(() => {
    searchObj.onSearch = onSearch
  }, [onSearch, fetchGetSearchServerPage, protocols, agentCategory])

  useEffect(() => {
    fetchGetSearchServerPage()
  }, [curPageStore])

  // 监听筛选条件变化
  useEffect(() => {
    fetchGetSearchServerPage()
  }, [protocols, agentCategory, searchLike, selectedSpace])

  useEffect(() => {
    // 首次请求全部数据
    fetchGetSearchServerPage({
      page: 1,
      pageSize,
    })
  }, [pageSize, isRefresh])

  const handleApply = (info) => {
    applyRef?.current?.open(info)
  }
  return (
    <div className={css['page-wrapper']}>
      <div className={classNames(css['list-wrapper'], list.length === 0 ? css.itemEmpty : '')}>
        {list.map((agent, index) => {
          return <AgentCard
          onApply={handleApply}
          key={index}
          agent={agent}
          userInfoMap={userInfoMap}
          index={index} />
        })}
        {list.length === 0 && !loading ? (
          <div className={css.noData}>
            <ProEmpty description="暂无数据" />
          </div>
        ) : null}
        <Loading loading={loading} />
      </div>
      <div className={css['pagination-wrapper']}>
        <Pagination
          onChange={(page, size) => {
            setPageSize(size)
            if (size !== pageSize) {
              page = 1
            }
            setCurPageStore(page)
          }}
          border
          showSizeChanger
          pageSize={pageSize}
          current={curPageStore}
          total={pageData.totalElements || 0}
          showTotal={(total) => `共 ${total} 条`}
        />
      </div>
    </div>
  )
}

export default AgentList

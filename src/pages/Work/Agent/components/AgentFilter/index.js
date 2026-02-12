import { getCatServerSum } from '@/api/home'
import { ReactComponent as ActiveIcon } from '@/assets/work-home/active.svg'
import {
  agentCategoryAtom,
  agentCategoryListAtom,
  protocolsAtom,
  searchLikeAtom,
} from '@/store/agentSquare.js'
import { SearchOutlined } from '@ant-design/icons'
import { Input } from '@jd/jdesign-react'
import classNames from 'classnames'
import { useAtom } from 'jotai'
import { useEffect, useState } from 'react'
import { protocolTabs } from '../../config/index'
import styles from './index.less'
/**
 * 智能体广场筛选组件
 */
const AgentFilter = () => {
  // 当前协议类型
  const [protocols, setProtocols] = useAtom(protocolsAtom)
  // 智能体分类列表
  const [agentCategoryList, setAgentCategoryList] = useAtom(agentCategoryListAtom)
  // 当前选中的智能体分类
  const [agentCategory, setAgentCategory] = useAtom(agentCategoryAtom)
  // 搜索词
  const [, setSearchLike] = useAtom(searchLikeAtom)
  const [searchName, setSearchName] = useState('')

  useEffect(() => {
    // 获取智能体分类
    const fetchCatServerSum = async () => {
      try {
        const res = await getCatServerSum()
        const list = res || []
        list.unshift({
          catName: '全部',
          id: 0,
        })
        setAgentCategoryList(list)
      } catch (error) {
        console.error('智能体分类获取失败', error)
      }
    }
    fetchCatServerSum()
    // eslint-disable-next-line react-hooks/exhaustive-deps

    // 组件销毁 清空 搜索词
    return () => {
      setProtocols('all');
      setAgentCategory(0);
      setSearchName('');
      setSearchLike('');
    }
  }, [])

  return (
    <div className={styles.filter}>
      {/* 协议类型 */}
      <div className={styles.category}>
        <div className={styles.btnsTit}>协议类型</div>
        <div className={styles.tabs}>
          {protocolTabs?.map((category) => (
            <div
              onClick={() => setProtocols(category.key)}
              key={category.key}
              className={classNames([
                styles.tabsItem,
                { [styles.active]: protocols === category.key },
              ])}
            >
              <span>{category.label}</span>
              <ActiveIcon />
            </div>
          ))}
        </div>
      </div>
      {/* 智能体分类 */}
      <div className={styles.category}>
        <div className={styles.btnsTit}>智能体分类</div>
        <div className={styles.tabs}>
          {agentCategoryList?.map((category) => (
            <div
              onClick={() => setAgentCategory(category.id)}
              key={category.id}
              className={classNames([
                styles.tabsItem,
                { [styles.active]: agentCategory === category.id },
              ])}
            >
              <span>{category.catName}</span>
              <ActiveIcon />
            </div>
          ))}
        </div>
      </div>
      <div className={styles.search}>
        <Input
          allowClear
          placeholder="搜索智能体"
          prefix={<SearchOutlined />}
          style={{ width: 300 }}
          value={searchName}
          onChange={(e) => {
            const { value: val } = e.target
            setSearchName(val)
          }}
          onPressEnter={(e) => {
            setSearchLike(e.target.value)
          }}
          onBlur={(e) => {
            setSearchLike(e.target.value)
          }}
        />
      </div>
    </div>
  )
}

export default AgentFilter

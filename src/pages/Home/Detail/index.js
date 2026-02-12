import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { Breadcrumb, Tabs, Tooltip, Tag, Button } from 'antd'
import { FieldTimeOutlined, ToolOutlined, ArrowLeftOutlined } from '@ant-design/icons'
import dayjs from 'dayjs'
import { getDetailBaseInfo, agentQueryDetail, agentCardInfo, queryAgentSkills } from '@/api/detail'
import Loading from '@/components/Loading'
import { commafy } from '@jd/mcp-ui-components'
import css from './index.less'
import { UserInfoPopover } from '@jd/mcp-ui-components'

import Overview from '../components/Overview'
import Skill from '../components/Skill'
import Config from '../components/Config'
import AdvancedConfig from '../components/AdvancedConfig'
import AgentCard from '../components/AgentCard'

const reg = /#*\s*接口联系人\s*\n\s*(.*)([^#\n]+)/

const Detail = (props) => {
  const { id } = useParams()
  const [detail, setDetail] = useState({})
  const [loading, setLoading] = useState(false)
  const [overview, setOverview] = useState({})
  const [skill, setSkill] = useState([])
  const [agentCard, setAgentCard] = useState()
  const [spin, setSpin] = useState(false)
  const [erps, setErps] = useState([])
  const [searchParams] = useSearchParams()
  const hasFrom = searchParams.has('from')

  const onChange = useCallback(
    async (key) => {
      setSpin(true)
      try {
        if (key === 'overview') {
          const res = await agentQueryDetail({ agentId: id })
          setOverview(res)
        } else if (key === 'skill') {
          const res = await queryAgentSkills({ agentId: id })
          setSkill(res)
        } else if (key === 'agentCard') {
          const res = await agentCardInfo({ agentId: id })
          setAgentCard(res)
        }
      } catch (error) {
        console.error(error)
      } finally {
        setSpin(false)
      }
    },
    [id],
  )

  const fetchDetailBaseInfo = useCallback(async () => {
    setLoading(true)
    try {
      const res = await getDetailBaseInfo({ agentId: id })
      const next = res || {}

      setDetail(next)
    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
    }
  }, [id])

  const items = useMemo(() => {
    const next = hasFrom
      ? [
          {
            title: (
              <Link to="/work/agent">
                <ArrowLeftOutlined style={{ marginRight: 5 }} />
                Agent管理
              </Link>
            ),
          },
        ]
      : [
          {
            title: (
              <Link to="/index">
                <ArrowLeftOutlined style={{ marginRight: 5 }} />
                首页
              </Link>
            ),
          },
        ]
    if (Object.keys(detail).length) {
      next.push({
        title: '详情页',
      })
    }
    return next
  }, [detail])

  const contents = useMemo(() => {
    const tabs = [
      {
        key: 'overview',
        label: '概要',
        children: (
          <div className={css.tabItem}>
            <Overview agentDetail={overview.des} detail={detail} />
          </div>
        ),
      },
      {
        key: 'skill',
        label: '技能',
        children: (
          <>
            <Loading loading={spin} />
            <div className={css.tabItem}>
              <Skill data={skill} />
            </div>
          </>
        ),
      },
      {
        key: 'config',
        label: '高级配置',
        children: (
          <div className={css.tabItem}>
            <Loading loading={spin} />
            <AdvancedConfig data={detail} />
          </div>
        ),
      },
      {
        key: 'agentCard',
        label: 'AgentCard 全文',
        children: (
          <div className={css.tabItem}>
            <Loading loading={spin} />
            <AgentCard data={agentCard} />
          </div>
        ),
      },
    ]

    return tabs
  }, [detail, spin, loading, erps])

  useEffect(() => {
    fetchDetailBaseInfo()
    onChange('overview')
  }, [])

  return (
    <div className={css['detail-wrapper']}>
      <div className={css['detail-wrapper-con']}>
        <div className={css['breadcrumb']}>
          <Breadcrumb items={items} />
        </div>
        <div className={css['base-wrapper']}>
          <div className={css['base-wrapper-top']}>
            <div className={css['base-wrapper-con']}>
              <div className={css['icon']}>
                <img src={detail?.iconUrl} />
                <div className={css.avatarWrapper}>
                  <Tooltip title={detail.name}>
                    <span className={css['serverName']}>{detail.name}</span>
                  </Tooltip>
                  <div className={css.label}>
                    <UserInfoPopover
                      className={css['base-wrapper-info']}
                      info={detail.hrBaseInfo || { userName: detail.contactErps }}
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className={css.btnWrapper}>
              <Button
                disabled={!detail.providerUrl}
                onClick={() => {
                  if (!detail.providerUrl) {
                    return false
                  }
                  window.open(detail.providerUrl, '_blank')
                }}
                style={{ marginRight: 10 }}
              >
                查看文档
              </Button>
              {/* <Button
            color="default" variant="solid"
            type='primary'>
            智能体调式
          </Button> */}
            </div>
          </div>

          <div className={css['base-wrapper-desc']}>
            <Tooltip title={detail.description}>{detail.description}</Tooltip>
          </div>

          <div className={css.tags}>
            {detail?.agentTags?.split(new RegExp(`,|，`)).map((ele) => {
              return (
                <Tag key={ele} color="default">
                  #{ele}
                </Tag>
              )
            })}
          </div>

          <div className={css.labelTags}>
            <div className={css.labelLeft}>
              <span className={css['tag']}>
                <FieldTimeOutlined />
                {dayjs(detail.createTime).format('YYYY-MM-DD HH:mm:ss')}
              </span>
              <span className={css['tag']}>
                <ToolOutlined />
                {commafy(detail.visitNum || 0)}
              </span>
            </div>
            {/* <Tag className={css.labelRight}>
          <span className={css.item}></span>
          {detail.providerOrganization}
        </Tag> */}
          </div>
        </div>
        <div className={css['detail-content']}>
          <div className={css['detail-content-tab']}>
            <Tabs
              defaultActiveKey="overview"
              items={contents}
              onChange={(key) => {
                onChange(key)
              }}
            />
          </div>
          <div className={css['detail-content-config']}>
            <Config />
          </div>
        </div>
      </div>
    </div>
  )
}

export default React.memo(Detail)

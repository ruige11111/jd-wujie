import { agentCardInfo, agentQueryDetail, getDetailBaseInfo, queryAgentSkills } from '@/api/detail'
import Loading from '@/components/Loading'
import { commafy } from '@jd/mcp-ui-components'
import { Button, Tabs, Tag, Tooltip } from '@jd/jdesign-react'
import dayjs from 'dayjs'
import React, { useCallback, useEffect, useMemo, useState, useRef } from 'react'
import { Link, useParams } from 'react-router-dom'
import css from './index.less'
import bookIcon from '@/assets/work-agent/book-icon.png'
import AdvancedConfig from './components/AdvancedConfig'
import AgentCard from './components/AgentCard'
import Overview from './components/Overview'
import Skill from './components/Skill'
import UserAvatars from '../AgentList/components/UserAvatars'
import AgentApply from '../AgentApply/index.js'
import slashIcon from '@/assets/work-agent/slash-icon.png'
import { getUserInfo } from '@/api/common.js'
import UserInfoList from '@/components/UserInfoList/index.js';

const Detail = (props) => {
  const { id } = useParams()
  const [detail, setDetail] = useState({})
  const [loading, setLoading] = useState(false)
  const [overview, setOverview] = useState({})
  const [skill, setSkill] = useState([])
  const [agentCard, setAgentCard] = useState()
  const [spin, setSpin] = useState(false)
  const [erps] = useState([])
  const [userInfoMap, setUserInfoMap] = useState({});
  const [userErps, setUserErps] = useState([]);

  useEffect(() => {
    if (!detail || !detail.contactErps) {
      return
    }
    const userList = [];
    const erps = detail.contactErps.includes(',') ? detail.contactErps.split(',') : [detail.contactErps];
    userList.push(...erps);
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
  }, [detail]);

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

  const contents = useMemo(() => {
    const tabs = [
      {
        key: 'overview',
        label: '概要',
        children: (
          <div className={css.tabItem}>
            <Overview agentDetail={overview?.des} detail={detail} />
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [detail, spin, loading, erps, overview])

  useEffect(() => {
    fetchDetailBaseInfo()
    onChange('overview')
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  const myModelRef = useRef()
  return (
    <div className={css['detail-wrapper']}>
      <div className={css['detail-wrapper-con']}>
        {/* 导航 */}
        <div className={css['breadcrumb']}>
          <div className={css['breadcrumbContainer']}>
            <span className={css['breadcrumbLink']}>
              <Link to="/work/agent">智能体仓库</Link>
            </span>
            <img className={css['separatorIcon']} alt="" src={slashIcon} />
            <span className={css['breadcrumbCurrent']}>智能体详情</span>
          </div>
        </div>
        {/* 头部 */}
        <div className={css['base-wrapper']}>
          <div className={css['base-wrapper-top']}>
            <div className={css['base-wrapper-con']}>
              <div className={css['icon']}>
                <img src={detail?.iconUrl} alt="" />
                <div className={css.avatarWrapper}>
                  <div className={css['serverNameWrapper']}>
                    <Tooltip title={detail.name}>
                      <span className={css['serverName']}>{detail.name}</span>
                    </Tooltip>
                    {detail.protocolType && (
                      <div className={css['serverNameProtocol']}>
                        <span className={css['protocol-tag']}>
                          {detail.protocolType === 'a2a' ? 'A2A协议' : 'Oxygen协议'}
                        </span>
                      </div>
                    )}
                    <div className={css.tags}>
                      {detail?.agentTags?.split(new RegExp(`,|，`))?.reduce((acc, cur) => {
                        if(cur) {
                          acc.push(
                            <Tag key={cur} color="gray">
                              {cur}
                            </Tag>
                          )
                        }
                        return acc;
                      },[])}
                    </div>
                  </div>

                  <div className={css['base-wrapper-desc']}>
                    {/* <Tooltip title={detail.description} overlayInnerStyle={{ width: 500 }}> */}
                      {detail.description}
                    {/* </Tooltip> */}
                  </div>
                  <div className={css.label}>
                    <span className={css.labelText}>负责人</span>
                    <UserInfoList list={userErps.map((item) => {
                      return userInfoMap[item] || {}
                    })} />
                    <span className={`${css['tag']} ${css.labelText}`}>
                      <span
                        className={css.labelText}
                        style={{
                          marginLeft: '16px',
                        }}
                      >
                        最后更新
                      </span>
                      {dayjs(detail.createTime).format('YYYY-MM-DD HH:mm:ss')}
                    </span>
                    {/* <span className={`${css['tag']} ${css.labelText}`}>
                      <span
                        className={css.labelText}
                        style={{
                          marginLeft: '16px',
                        }}
                      >
                        更新次数
                      </span>
                      {commafy(detail.visitNum || 0)}
                    </span> */}
                  </div>
                </div>
              </div>
            </div>
            <div className={css.btnWrapper}>
              {/* 这块没加图标，一个有图标一个没有不和谐 */}
              <Button
                disabled={!detail.documentationUrl}
                onClick={() => {
                  if (!detail.documentationUrl) {
                    return false
                  }
                  window.open(detail.documentationUrl, '_blank')
                }}
                className={css.docBtn}
              >
                <img src={bookIcon} alt="" />
                介绍文档
              </Button>
              <Button
                color="default"
                variant="solid"
                type="primary"
                onClick={() => {
                  myModelRef.current.open({ id: detail.id })
                }}
              >
                申请调用
              </Button>
            </div>
          </div>

          <div className={css.labelTags}>
            <div className={css.labelLeft}></div>
            {/* <Tag className={css.labelRight}>
          <span className={css.item}></span>
          {detail.providerOrganization}
        </Tag> */}
          </div>
        </div>
        {/*   内容 */}
        <div className={css['detail-content']}>
          <div className={css['detail-content-tab']}>
            <Tabs
              defaultActiveKey="overview"
              items={contents}
              onChange={(key) => {
                onChange(key)
              }}
              type="card"
            />
          </div>
          {/* <div className={css['detail-content-config']}>
            <Config />
          </div> */}
        </div>
      </div>
      <AgentApply ref={myModelRef} />
    </div>
  )
}

export default React.memo(Detail)

import { useEffect, useState } from 'react';
import eyeIcon from '@/assets/work-agent/eye.png'
import { commafy } from '@jd/mcp-ui-components'
import classNames from 'classnames'
import dayjs from 'dayjs'
import { useNavigate } from 'react-router-dom'
import UserAvatars from '../UserAvatars/index.jsx'
import styles from './index.less'
import { Typography } from '@jd/jdesign-react'
import { Tooltip } from '@jd/jdesign-react'
import { Popover } from '@jd/jdesign-react'
import { getUserInfo } from '@/api/common.js'
import UserInfoList from '@/components/UserInfoList/index.js';

const { Text } = Typography
const AgentCard = ({ agent, onApply, index, userInfoMap }) => {
  const navigate = useNavigate();
  // const [userInfoMap, setUserInfoMap] = useState({});
  const [userErps, setUserErps] = useState([]);

  useEffect(() => {
    if (!agent || !agent.contactErps) {
      return
    }
    const userList = [];
    const erps = agent.contactErps.includes(',') ? agent.contactErps.split(',') : [agent.contactErps];
    userList.push(...erps);
    setUserErps([...new Set(userList)]);

    // getUserInfo({
    //   erpList: [...new Set(userList)],
    // }).then(data => {
    //   const userMap = {}
    //   data?.forEach(item => {
    //     userMap[item.userName] = item
    //   })
    //   setUserInfoMap(userMap)
    // })
  }, [agent])

  const handleCardClick = () => {
    navigate(`/work/agent/detail/${agent.id}`)
  }

  const handleApply = () => {
    onApply && onApply(agent)
  }

  const renderTags = (agentTags) => {
    if (agentTags) {
      const tags = agentTags?.split(new RegExp(',|，'))
      const items = []
      if (tags.length > 0) {
        if (tags[0]) {
          items.push(
            <Text key={0} className={styles['item-tags']} ellipsis={{ tooltip: tags[0] }}>
              {tags[0]}
            </Text>,
          )
        }
      }
      if (tags.length > 1) {
        items.push(
          <Popover
            key={1}
            title={<div className={styles['popover-title']}>智能体标签</div>}
            content={
              <div className={styles['popover-protocol']}>
                {tags.map((tag, i) => (
                  <span key={i} className={styles['item-tags']}>
                    {tag}
                  </span>
                ))}
              </div>
            }
          >
            <span className={styles['item-tags']}>+{tags.length - 1}</span>
          </Popover>,
        )
      }
      return items
    }
  }

  return (
    <div key={index} className={styles['item']}>
      {/* 头部区域 */}
      <div className={styles['item-header']} onClick={handleCardClick}>
        <div className={styles['item-header-logo']}>
          <img src={agent.iconUrl} alt={agent.name} />
        </div>
      </div>
      <div className={styles['item-content']}>
        <Text className={styles['item-content-name']} ellipsis={{ tooltip: agent.name }}>
          {agent.name}
        </Text>
        <div className={styles['item-content-info']}>
          {/* 协议标签区域 */}
          {agent.protocolType && (
            <div className={styles['item-content-protocol']}>
              <span className={classNames(styles['protocol-tag'])}>
                {agent.protocolType === 'a2a' ? 'A2A协议' : 'Oxygen协议'}
              </span>
              {renderTags(agent.agentTags)}
            </div>
          )}
          {/* 用户头像区域 */}
          <div className={styles['item-users']}>
            <UserInfoList list={userErps.map((item) => {
              return userInfoMap[item] || {}
            })} />
          </div>
          {/* 描述区域 */}
          <div className={styles['item-desc']}>
            <Tooltip title={agent.description} placement="leftTop" width={400}>
              <span className={styles['item-desc-content']}>{agent.description}</span>
            </Tooltip>
          </div>
        </div>
      </div>
      <div>
        <div className={styles['item-line']}></div>
        {/* 底部信息 */}
        <div className={styles['item-footer']}>
          <div className={styles['item-footer-time']}>
            最后更新 {dayjs(agent.createTime).format('MM-DD')}
          </div>
          {/* <div className={styles['item-footer-visits']}>
            <img src={eyeIcon} alt="" srcSet="" />
            {commafy(agent.visitNum || 0)}
          </div> */}
        </div>
        <div className={styles['item-footer-hover']}>
          <div onClick={handleApply} className={styles.apply}>
            申请调用
          </div>
          {/* 分割线 */}
          <div className={styles.divider}></div>
          <div className={styles.viewDetails} onClick={handleCardClick}>
            查看详情
          </div>
        </div>
      </div>
    </div>
  )
}

export default AgentCard

import React from 'react'
import classNames from 'classnames'
// import {
//   Popover,
// } from 'antd'
// import Persion from '@/assets/dongdong.svg'
import { ReactComponent as Icon } from './icon.svg'
import { Tooltip, Avatar, Popover } from '@jd/jdesign-react'
import css from './index.less'

const Persion = 'https://storage.jd.com/hub-static/images/default-avatar.png'

function UserInfoPopover({ info, className = '', children, only = false,list }) {
  const { userName, realName, headImg, email, organizationFullName, positionShowName } = info
  const toDD = () => {
    window.location.href = 'timline://chat/?topin=' + userName
  }
  // 判断是否需要显示tooltip
  const shouldShowTooltip = (text) => {
    return text && text !== '-' && text.length > 2 && list.length>3;
  };
  const displayName = realName || userName || '-';
  return (
    <Popover
      overlayClassName={css['user-info-popover']}
      trigger="click"
      arrow={true}
      icon={false}
      // open={true}
      placement="topLeft"
      content={
        <div className={classNames(css['user-card-title'])}>
          <div className={css['preview-people-top']}>
            <img src={headImg || Persion} className={css['people-icon']} />
            <div className={css['people-info']}>
              <div className={css['preview-people-name']}>{realName || userName || '-'}</div>
              <div className={css['preview-people-desc']}>erp: {userName || '-'}</div>
            </div>
            <div className={css['preview-people-chat']}>
              <div className={css['icon-bg']} onClick={() => toDD(info)}>
                <Icon />
              </div>
            </div>
          </div>
          <div className={css['preview-people-container']}>
            <div className={css['people-item']}>
              <span className={css['title']}>部门</span>
              <span className={css.content}>{organizationFullName || '-'}</span>
            </div>
            <div className={css['people-item']}>
              <span className={css['title']}>岗位</span>
              <span className={css.content}>{positionShowName || '-'}</span>
            </div>
            <div className={css['people-item']}>
              <span className={css['title']}>邮箱</span>
              <span className={css.content}>{email || '-'}</span>
            </div>
          </div>
        </div>
      }
    >
      {only ? (
        <a
          href={'timline://chat/?topin=' + userName}
          onClick={(e) => {
            e.stopPropagation()
          }}
        >
          {/* <Tooltip size="small" title={realName || userName || '-'} placement="top">
            <span className={classNames(css['user-info'], className)}>
              <img src={headImg || Persion} alt="" />
              <span className={css.realName}>{realName || userName || '-'}</span>
            </span>
          </Tooltip> */}
           <span className={classNames(
              css['user-info'],
              className,
            )}>
              <img src={headImg || Persion} alt="" />
              {only === true && shouldShowTooltip(displayName)  ? (
                <Tooltip size="small" title={displayName} placement="top">
                  <span className={css.realName}>{displayName}</span>
                </Tooltip>
              ) : (
                <span className={css.realName}>{displayName}</span>
              )}
            </span>
        </a>
      ) : (
        <Avatar src={headImg || Persion}></Avatar>
      )}
    </Popover>
  )
}

export default React.memo(UserInfoPopover)

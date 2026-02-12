import { ErpCard } from '@jd/jdesign-react-pro'
import css from './index.less'
import { Popover } from '@jd/jdesign-react'

import {
  generateAvatarColor,
  getInitials,
} from '@/utils/avatar';

const Persion = 'https://storage.jd.com/hub-static/images/default-avatar.png'

const UserAvatars = ({ contactErps }) => {
  // 获取首字母


  // 处理 contactErps，按逗号分割成用户数组
  const getContactUsersAll = () => {
    if (!contactErps) return []
    return contactErps.split(',').filter((user) => user.trim())
  }
  const contactUsersAll = getContactUsersAll()
  // 最多显示5个用户
  const showContactUsers = contactUsersAll.slice(0, 5)

  // 渲染用户头像
  const renderUserAvatar = (userName, userIndex) => {
    const initials = getInitials(userName.trim())
    const backgroundColor = generateAvatarColor(userName.trim())

    return (
      <div key={userIndex} className={css['user-avatar-wrapper']}>
        <ErpCard erp={userName.trim()} trigger="hover">
          <div className={css['user-avatar']} style={{ backgroundColor }}>
            {initials}
          </div>
        </ErpCard>
      </div>
    )
  }
  const userAllContent = () => {
    return (
      <>
        <div className={'all-users-title'}>负责人</div>
        <div className={'all-users'}>
          {/* 展示所有的联系人 */}
          {contactUsersAll.map((userName, userIndex) => (
            <div key={userIndex} className="all-users-item-wrapper">
              <ErpCard erp={userName.trim()} trigger="click">
                <span className="all-users-name">{userName.trim()}</span>
              </ErpCard>
            </div>
          ))}
        </div>
      </>
    )
  }
  return (
    <div className={css['user-info']}>
      <div className={css['user-avatars']}>
        {showContactUsers.length > 0 && (
          <>
            {showContactUsers.map((userName, userIndex) => renderUserAvatar(userName, userIndex))}
            {/* 多余 5 个人时，展示 +Num */}
            {contactUsersAll.length > 5 && (
              <Popover content={userAllContent} open={true}>
                <span className={css['more-users']}>
                  <div
                    className={css['user-avatar']}
                    style={{ backgroundColor: 'rgba(208, 209, 214, 1)' }}
                  >
                    +{contactUsersAll.length - 5}
                  </div>
                </span>
              </Popover>
            )}
          </>
        )}
      </div>
      {/* 只有一个负责人时，展示名称 */}
      {showContactUsers.length === 1 && (
        <span className={css['one-user-names']}>{contactUsersAll[0]}</span>
      )}
    </div>
  )
}

export default UserAvatars

// 添加头像默认组件 展示名称的第一个字符


import React, {} from 'react'

import {
  generateAvatarColor,
  getInitials,
} from '@/utils/avatar';

import css from './index.less'



const DefaultAvatar = (props) => {
  const {
    size = {},
    userName,
  } = props;

  const name = userName || ''
  const initials = getInitials(name.trim())

  const backgroundColor = generateAvatarColor(name.trim())

  return <span className={css['user-avatar']} style={{ 
      backgroundColor,
      ...size,
    }}>
    {initials}
  </span>
}

export default React.memo(DefaultAvatar);
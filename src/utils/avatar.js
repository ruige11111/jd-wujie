  
// 生成用户头像颜色
export const generateAvatarColor = (name) => {
  const colors = [
    'rgba(51, 177, 255, 1)',
    'rgba(28, 180, 201, 1)',
    'rgba(55, 104, 250, 1)',
    'rgba(189, 58, 194, 1)',
    'rgba(240, 132, 51, 1)',
  ]
  let hash = 0
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash)
  }
  return colors[Math.abs(hash) % colors.length]
}

// 获取名称第一个字符
export const getInitials = (name) => {
  if (!name) return '?'
  return name.charAt(0).toUpperCase()
}
import { atom } from 'jotai'
// 当前登录人信息
export const userInfoAtom = atom({})

// 空间列表数据
export const spaceListAtom = atom([])
export const selectedSpaceAtom = atom(null)

// 是否有管理权限
export const hasManagePermissionAtom = atom(false)

// 侧边栏折叠状态
export const collapsedAtom = atom(false)
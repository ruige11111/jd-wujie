import { atom } from 'jotai'

// 协议类型
export const protocolsAtom = atom('all')

// 当前选中的智能体分类
export const agentCategoryAtom = atom(0)

// 智能体分类
export const agentCategoryListAtom = atom([])

// 搜索词
export const searchLikeAtom = atom('')

// 首页当前分页第几页
export const curPageAtom = atom(1)

// 首页空间类型
export const spaceTypeAtom = atom(0)

// 首页列表接口缓存
export const searchObj = {
  onSearch: () => {},
}

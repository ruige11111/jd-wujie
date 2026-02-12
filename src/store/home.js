import { atom } from 'jotai'

// 首页分类列表
export const catListAtom = atom([])

// 当前分类
export const catCurIndexAtom = atom(0)

// 首页协议类型当前索引
export const activeKeyAtom = atom('all')

// 首页搜索关键字
export const keyWordAtom = atom('')

// 首页当前分页第几页
export const curPageAtom = atom(1)

// 首页空间类型
export const spaceTypeAtom = atom(0)

// 首页列表接口缓存
export const searchObj = {
  onSearch: () => {},
}

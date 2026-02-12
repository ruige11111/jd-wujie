import { atom } from 'jotai'

// 当前选中模型类型
export const categoryAtom = atom('all')

// 当前选中模型分类
export const usagesAtom = atom('all')

// 所有模型分类
export const classificationsAtom = atom([])

// 当前筛选条件
export const modelNameAtom = atom('')

// 模型分类
export const categoryListAtom = atom([])

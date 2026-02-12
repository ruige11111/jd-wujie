import { request } from './http'

// 获取模型分类列表
export function devModelsClassification(data = {}) {
  return request({
    method: 'post',
    functionId: 'dev_models_classification',
    data,
  })
}

// 查询模型列表
export function devModelsQuery(data = {}) {
  return request({
    method: 'post',
    functionId: 'dev_models_query',
    data,
  })
}

// 新建模型
export function devModelsAdd(data = {}) {
  return request({
    method: 'post',
    functionId: 'dev_models_add',
    data,
  })
}

// 修改模型
export function devModelsModify(data = {}) {
  return request({
    method: 'post',
    functionId: 'dev_models_modify',
    data,
  })
}

// 删除模型
export function devModelsDelete(data = {}) {
  return request({
    method: 'post',
    functionId: 'dev_models_delete',
    data,
  })
}

// 查询我的模型列表
export function devModelsQuerySelf(data = {}) {
  return request({
    method: 'post',
    functionId: 'dev_models_query_self',
    data,
  })
}

// 新建我的模型
export function devModelsSelfSave(data = {}) {
  return request({
    method: 'post',
    functionId: 'dev_models_self_save',
    data,
  })
}

// 修改我的模型
export function devModelsSelfSaveOrModify(data = {}) {
  return request({
    method: 'post',
    functionId: 'dev_models_self_modify',
    data,
  })
}

// 删除我的模型
export function devModelsSelfDelete(data = {}) {
  return request({
    method: 'post',
    functionId: 'dev_models_self_delete',
    data,
  })
}

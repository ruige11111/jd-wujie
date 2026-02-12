import { request } from './http'

// 工作流模版分页列表
export function workflowTemplatePageList(data = {}) {
  return request({
    method: 'post',
    functionId: 'workflow_template_page_list',
    data,
  })
}

// 工作流模版标签列表
export function workflowTemplateTags(params = {}) {
  return request({
    method: 'get',
    functionId: 'workflow_template_tags',
    params,
  })
}

// 工作流模版保存
export function workflowTemplateSave(data = {}) {
  return request({
    method: 'post',
    functionId: 'workflow_template_save',
    data,
  })
}

// 工作流模版删除
export function workflowTemplateDelete(data = {}) {
  return request({
    method: 'post',
    functionId: 'workflow_template_delete',
    data,
  })
}

// 工作流模版更新
export function workflowTemplateUpdate(data = {}) {
  return request({
    method: 'post',
    functionId: 'workflow_template_update',
    data,
  })
}

// 工作流模版详情
export function workflowTemplateDetail(data = {}) {
  return request({
    method: 'post',
    functionId: 'workflow_template_detail',
    data,
  })
}

export function workflowTemplateSquareDetail(data = {}) {
  return request({
    method: 'post',
    functionId: 'workflow_template_square_detail',
    data,
  })
}
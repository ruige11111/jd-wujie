import { request } from './http'

const post = (data, functionId) => {
  return request({
    method: 'post',
    functionId,
    data,
  })
}

// 分页查询广场工作流模版
export const getWorkflowTemplateSquareList = (data) => post(data, 'workflow_template_square_list')

// 根据工作流模版创建工作流
export const setWorkflowTemplateCreatewf = (data) => post(data, 'workflow_template_createwf')
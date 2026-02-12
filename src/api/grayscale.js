import { request } from './http'

export function grayStrategyPage(data = {}, params) {
  return request({
    method: 'post',
    functionId: 'gray_strategy_page',
    data,
    params,
  })
}

export function grayDeleteStrategy(data = {}, params) {
  return request({
    method: 'post',
    functionId: 'gray_del_strategy',
    data,
    params,
  })
}

export function grayEditStatus(data = {}, params) {
  return request({
    method: 'post',
    functionId: 'gray_edit_status',
    data,
    params,
  })
}

export function grayEditStrategy(data = {}, params) {
  return request({
    method: 'post',
    functionId: 'gray_edit_strategy',
    data,
    params,
  })
}

export function grayStrategyDetailQuery(data = {}, params) {
  return request({
    method: 'post',
    functionId: 'gray_strategy_detail_query',
    data,
    params,
  })
}

export function graySaveStrategy(data = {}, params) {
  return request({
    method: 'post',
    functionId: 'gray_save_strategy',
    data,
    params,
  })
}

export function grayTemplateList(data = {}, params) {
  return request({
    method: 'get',
    functionId: 'gray_template_list',
    data,
    params,
  })
}

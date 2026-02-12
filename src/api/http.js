import axios from 'axios'
// import { warning } from '@/components/modal'
import qs from 'qs'
import { message } from '@jd/jdesign-react'

message.config({
  top: 100,
  duration: 2,
  maxCount: 3,
  rtl: true,
})

const ajax = axios.create({
  timeout: 20000, // 请求超时时间
  paramsSerializer: {
    serialize: function (params) {
      return qs.stringify(params, { arrayFormat: 'repeat' })
    },
  },
  headers: {
    'Content-Type': 'application/json',
  },
  baseURL: process.env.APP_API_URL,
  withCredentials: true,
})
// request拦截器
ajax.interceptors.request.use(
  (config) => {
    config.url = ''
    const commonParams = {
      appid: 'ai-agent-plat-web',
      loginType: 7,
      functionId: config.functionId,
    }
    if (config.method === 'get') {
      const params = {
        ...commonParams,
        ...config.params,
      }
      // if(config.params){
      //   params.body = JSON.stringify(config.params);
      // }
      config.params = params
    } else {
      const queryString = Object.keys(commonParams)
        .map((key) => `${encodeURIComponent(key)}=${encodeURIComponent(commonParams[key])}`)
        .join('&')

      config.url = '?' + queryString
      // if(config.data){
      //   config.data.body = JSON.stringify(config.data);
      // }
    }

    // config配置
    return config
  },
  (error) => {
    Promise.reject(error)
  },
)

// respone拦截器
ajax.interceptors.response.use(
  async (response) => {
    const { code, data, msg, echo } = response.data
    if (code === 200) {
      return data
    } else if (code === 403) {
      window.location.href = data + '?redirect_uri=' + encodeURIComponent(window.location.href)
    } else if (code === '-1') {
      message.warning(echo)
      // return Promise.reject(echo);
    } else {
      message.warning(msg)
      // return Promise.reject(msg);
    }
  },
  async (error) => {
    const error_response = error.response || {}
    const error_data = error_response.data || {}
    let { config } = error
    if (config && config.message !== false) {
      let _message =
        error_data.message || error.code === 'ECONNABORTED' ? '连接超时，请稍候再试！' : '未知错误'
      message.error(_message)
      return Promise.reject(error)
    }
  },
)

function get(url, params) {
  params = params || {}
  let options = {
    method: 'get',
    url,
    params,
  }
  return ajax(options)
}

function postFormData(url, data) {
  data = data || {}
  let formData = new FormData()
  for (const key in data) {
    formData.append(key, data[key])
  }
  let options = {
    method: 'post',
    url,
    data: formData,
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  }
  return ajax(options)
}

function postJson(config = {}) {
  let options = {
    method: 'post',
    ...config,
    headers: {
      'Content-Type': 'application/json',
    },
  }
  return ajax(options)
}
function postForm(url, params) {
  params = params || {}
  let options = {
    method: 'post',
    url,
    params,
  }
  return ajax(options)
}

export default function request(options) {
  // return new Promise((resolve, reject) => {
  //   return ajax(options)
  //     .then(resolve)
  //     .catch(reject);
  // });

  return ajax(options)
}

export { ajax, get, postJson, postFormData, postForm, axios, request }

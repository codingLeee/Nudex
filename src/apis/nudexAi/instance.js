// utils/axiosInstance.js
import axios from 'axios'
import localforage from 'localforage'

import { localstorageKeys } from '@/interfaces/localstorageKeys'

const baseURL = import.meta.env.VITE_AI_BASE_URL

// 常规请求实例
export const instance = axios.create({
  baseURL,
})

instance.interceptors.request.use(
  async function (config) {
    const accessToken = await localforage.getItem(localstorageKeys.AccessToken_Nudex)
    config.headers.Authorization = accessToken
    return config
  },
  function (error) {
    return Promise.reject(error)
  },
)

instance.interceptors.response.use(
  (response) => {
    if (response?.status === 200) {
      return response.data
    }
  },
  (error) => {
    console.log(error)
    return Promise.reject({
      code: error?.status,
      msg: error.response.data.error,
    })
  },
)

// 流式请求专用实例
export const streamingInstance = axios.create({
  baseURL,
})

streamingInstance.interceptors.request.use(
  async function (config) {
    const accessToken = await localforage.getItem(localstorageKeys.AccessToken_Nudex)
    config.headers.Authorization = accessToken
    return config
  },
  function (error) {
    return Promise.reject(error)
  },
)

streamingInstance.interceptors.response.use(
  (response) => {
    console.log(response)
  },
  (error) => {
    console.log(error)
    const msg = JSON.parse(error.response.data)
    return Promise.reject({
      code: error?.status,
      msg: msg.error,
    })
  },
)

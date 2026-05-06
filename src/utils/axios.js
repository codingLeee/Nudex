import Axios from 'axios'
import localforage from 'localforage'

import { localstorageKeys } from '@/interfaces/localstorageKeys'

const initResponse = (response) => {
  const status = response?.data?.statusCode || response?.status || 404
  if (status >= 200 && status < 300) {
    return response.data
  } else if (status === 401) {
    window.dispatchEvent(new CustomEvent('unauthorized'))
  } else {
    console.error(`Unknown Error:`, response?.data)
    return null
  }
}

// Nuvo api
const nuvoApi = Axios.create({
  baseURL: import.meta.env.VITE_NUVO_BASE_URL,
})
nuvoApi.interceptors.request.use(
  async function (config) {
    const nuvoToken = (await localforage.getItem(localstorageKeys.AccessToken_Nuvo)) || {}
    const accessToken = nuvoToken.accessToken
    if (accessToken) {
      config.headers.Authorization = accessToken
      config.headers['access-token'] = accessToken
    }

    return config
  },
  function (error) {
    return Promise.reject(error)
  },
)
nuvoApi.interceptors.response.use(
  function (response) {
    return initResponse(response)
  },
  function (error) {
    return initResponse(error.response)
  },
)

// Agent api
const agentApi = Axios.create({
  baseURL: import.meta.env.VITE_AGENT_BASE_URL,
})

agentApi.interceptors.request.use(
  async function (config) {
    const referralToken = localStorage.getItem('referralToken')
    if (referralToken && !config.headers.Authorization) {
      config.headers.Authorization = referralToken
    }
    return config
  },
  function (error) {
    return Promise.reject(error)
  },
)

agentApi.interceptors.response.use(
  function (response) {
    return initResponse(response)
  },
  function (error) {
    return initResponse(error.response)
  },
)

// Referral api
const referralApi = Axios.create({
  baseURL: import.meta.env.VITE_REFERRAL_BASE_URL,
})

referralApi.interceptors.request.use(
  async function (config) {
    const referralToken = localStorage.getItem('referralToken')
    if (referralToken && !config.headers.Authorization) {
      config.headers.Authorization = referralToken
    }
    return config
  },
  function (error) {
    return Promise.reject(error)
  },
)

referralApi.interceptors.response.use(
  function (response) {
    return initResponse(response)
  },
  function (error) {
    return initResponse(error.response)
  },
)

const axiosApi = {
  nuvoApi,
  referralApi,
  agentApi,
}
export default axiosApi

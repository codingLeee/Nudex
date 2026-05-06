import { instance, streamingInstance } from './instance'

/**
 * 获取AI用户信息
 */
export async function fetchAiUserInfo() {
  return instance.get('/api/v1/user/info')
}

/**
 * 获取AI模型
 */
export async function fetchAiModels() {
  return instance.get('/api/v1/models')
}

/**
 * 获取每日用量
 */
export async function fetchAidaily() {
  return instance.get('/api/v1/usage/daily')
}

export async function fetchChatCompletion(params, onDownloadProgress) {
  return streamingInstance.post('/api/v1/chat/completions', params, {
    onDownloadProgress,
    responseType: 'text',
  })
}

import instance from './instance'

/**
 * 获取授权状态
 * @param {object} params
 * @param {string} params.hash
 * @returns {Promise<string>} status
 */
export async function fetchAuthorizedStatus(params) {
  return instance.get(`/${params.hash}/status`, {})
}

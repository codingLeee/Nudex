import instance from './instance'

/**
 * 提现
 * @param {Object} params
 * @param {string} params.coinType - 币种类型 e.g. 'EVM'
 * @param {string} params.amount - 数量
 * @param {string} params.tokenSymbol - 代币符号 e.g. 'NUDEX_USDT_18'
 * @param {string} params.tokenType - 代币类型 e.g. 'TOKEN'
 * @param {string} params['2FACode'] - 2FA Code
 * @param {string} params.chainId - 链 ID
 * @param {string} params.receiveAddress - 接收地址
 */
export async function withdraw(params) {
  return instance.post('/api/v1/withdraw', params)
}

/**
 * 提现历史
 * @param {Object} params
 * @param {number} params.pageNum - 页码
 * @param {number} params.pageSize - 每页数量
 * @param {string} params.tokenSymbol - 代币符号 e.g. 'NUDEX_USDT_18'
 * @param {string} params.status - 状态
 * @param {timestamp} params.startTime - 开始时间
 * @param {timestamp} params.endTime - 结束时间
 * @returns {Promise<Object>} data
 * @property {number} data.pageNum
 * @property {number} data.pageSize
 * @property {number} data.totalCounts
 * @property {number} data.totalPages
 * @property {array<WithdrawHistory>} data.list
 */
export async function fetchWithdrawHistory(params) {
  return instance.post('/api/v1/withdraw/history', params)
}

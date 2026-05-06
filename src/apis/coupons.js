import instance from './instance'

/**
 * 查询优惠卷列表
 * @param {Object} params
 * @param {number} params.pageSize - 每页数量
 * @param {number} params.pageNum - 当前页码
 * @returns {Promise<Object>} data
 * @property {Array} data.list - 优惠卷列表
 */
export async function researchUserCoupons(params) {
  return instance.get('/api/v1/user/coupon/list', { params })
}

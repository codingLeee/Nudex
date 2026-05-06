/* eslint-disable */
/**
 * 1+大写字母开头时，返回大写字母，其他原样返回
 * @param resolution
 * @returns {string|*}
 */
export function formatResolution(resolution) {
  var reg = /^1([A-Z])$/
  var match = reg.exec(resolution)
  return match ? match[1] : resolution
}

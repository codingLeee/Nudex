import { commonEnum } from './commonEnum'

const checkPasswordEnable = (val) => {
  let t = true
  if (val.length < 8 || val.length > 32) {
    t = false
  }
  if (!val.split('').find((x) => commonEnum.UPPERCASE_LIST.includes(x))) {
    t = false
  }

  if (!val.split('').find((x) => commonEnum.NUMBER_LIST.includes(x))) {
    t = false
  }
  return t
}

export const commonUtil = {
  checkPasswordEnable,
}

export const formatAddress = (address) => {
  if (address) {
    return address.slice(0, 4) + '...' + address.slice(-4)
  }
  return ''
}
export const formatUserName = (name, maxLength) => {
  if (name) {
    if (name.length > maxLength) {
      return name.slice(0, maxLength - 3) + '...'
    }
    return name
  }
  return null
}

export const generateSlug = (post) => {
  if (post.slug) return post.slug
  return post.title
    .toLowerCase()
    .replace(/[^a-z0-9\u4e00-\u9fa5\s-]/g, '') // 允许中文字符
    .replace(/\s+/g, '-')
    .trim()
}

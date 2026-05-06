import JSEncrypt from 'jsencrypt'

export const encrypt = (text) => {
  // 引入 https://github.com/travist/jsencrypt/blob/master/bin/jsencrypt.min.js
  // 创建一个新的 JSEncrypt 实例，并设置公钥
  const jse = new JSEncrypt()

  const publicString =
    '-----BEGIN PUBLIC KEY-----MIGfMA0GCSqGSIb3DQEBAQUAA4GNADCBiQKBgQCspX2aClcBNwleu/z67QrD0XtbxldODKOtCpajTkJUCoC8bNEmQB+e1fShKXzfEZPxdxVVdt3QDa0oWCcWTNEf3uNjJPy5OnoQbql/lqikfDBgzoeZXuS+8Nga61ThCQDrdrwojGEgHjgocWoy5iXSZq2C8t58essfnV+cAAYK0wIDAQAB-----END PUBLIC KEY-----'

  jse.setPublicKey(publicString)
  // 加密请求内容
  const encrypted = jse.encrypt(text)

  return encrypted
}

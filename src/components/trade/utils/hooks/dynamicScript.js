import { useEffect } from 'react'

export function useDynamicScript(linkWithParams, options) {
  useEffect(() => {
    const scripts = Array.from(document.querySelectorAll('script'))
    if (scripts && scripts.some((script) => script.src === linkWithParams)) {
      // 已经存在该js文件创建跳出
      return
    }
    const script = document.createElement('script')
    const attrs = options ? Object.keys(options) : []
    if (attrs.length) {
      attrs.forEach((item) => {
        script[item] = options[item]
      })
    }
    script.src = linkWithParams
    document.body.appendChild(script)
  }, [])
}

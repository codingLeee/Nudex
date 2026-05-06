import restrictedCountries from './restrictedCountries'

export const checkIPLocation = async () => {
  // 本地开发环境不限制
  if (/localhost|devnet/.test(location.href)) {
    return true
  }

  try {
    // 每月50000次后需付费
    const response = await fetch('https://ipinfo.io/json?token=6b7795b1d4a78e')
    const data = await response.json()
    const country = data.country
    const isAllowed = !restrictedCountries.includes(country)
    return isAllowed
  } catch (error) {
    console.error('Error fetching IP location:', error)
    return true
  }
}

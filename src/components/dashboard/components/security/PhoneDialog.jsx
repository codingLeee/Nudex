import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Button } from '@mui/material'
import SearchIcon from '@mui/icons-material/Search'

import Dialog from '@/components/public/dialog'
import axiosApi from '@/utils/axios'
import countryList from '@/assets/country/country-code.json'
import useCountdownSecond from '@/hooks/useCountdownSecond'
import NudexLoading from '@/components/basc-components/NudexLoading'
import useToast from '@/hooks/useToast'

const PhoneDialog = (props) => {
  const { t } = useTranslation()
  const toast = useToast()
  const { visible, close, securityInfo } = props
  const [phoneNumber, setPhoneNumber] = useState('')
  const [smsCode, setSmsCode] = useState('')
  const [lastTime, setLastTime] = useCountdownSecond(0)
  const [codeError, setCodeError] = useState(false)
  const [phoneError, setPhoneError] = useState(false)
  const [loading, setLoading] = useState(false)
  const [query, setQuery] = useState('')
  const [filterCountryList, setFilterCountryList] = useState([])

  const [form, setForm] = useState({
    showSelect: false,
    phone: '',
    country: {
      cn: '美国',
      en: 'United States',
      phone_code: '+1',
      country_code: 'us',
    },
  })

  useEffect(() => {
    setCodeError(false)
    setPhoneError(false)
    setPhoneNumber('')
    setSmsCode('')
  }, [visible])

  const handleSmsCode = (e) => {
    setSmsCode(e.target.value)
    setCodeError(false)
  }

  const countryName = (country) => {
    const locale = 'en'
    return locale === 'zh' ? country.cn : country.en
  }

  const changeCountry = (item) => {
    setForm((prevForm) => ({
      ...prevForm,
      country: item,
      showSelect: false,
    }))
  }

  const sendCode = async () => {
    try {
      let url = '/api/v1/oauth2/settings/send_sms_code'
      // const open_status = status ? 0 : 1
      const mobile = form.country.phone_code + phoneNumber
      const res = await axiosApi.nuvoApi.get(url, {
        params: {
          mobile,
        },
      })
      if (res.code === 200) {
        setLastTime(res?.data?.last_time)
        toast.success(t('withdraw.sendSMSCode'))
      } else {
        if (res.code === 10064) {
          setPhoneError(true)
        } else {
          toast.error(res.msg)
        }
      }
    } catch (e) {
      console.log('--error--', e)
    }
  }
  const checkMobile = async () => {
    const mobile = form.country.phone_code + phoneNumber

    if (mobile === securityInfo?.mobile) {
      toast.error(t('security.newMobileTip'))
      return null
    }
    try {
      // const open_status = status ? 0 : 1
      const res = await axiosApi.nuvoApi.get('/api/v1/oauth2/settings/mobile_check', {
        params: {
          mobile,
        },
      })
      if (res.code === 200) {
        if (res.data) {
          sendCode()
        } else {
          toast.error(t('security.mobileValid'))
        }
      } else {
        toast.error(res.msg)
      }
    } catch (e) {
      console.log('--error--', e)
    }
  }

  const smsCodeVerify = async () => {
    if (smsCode.length < 6) {
      return
    }
    setLoading(true)
    try {
      let url = '/api/v1/oauth2/settings/change_mobile'
      const mobile = form.country.phone_code + phoneNumber

      const res = await axiosApi.nuvoApi.post(url, {
        mobile,
        sms_code: smsCode,
        sms_open: true,
      })
      if (res.code === 200) {
        close()
        toast.success(t('toast.success'), { title: t('toast.tips') })
      } else {
        if (res.code === 10066) {
          setCodeError(true)
        } else {
          toast.error(res.msg)
        }
      }
    } catch (e) {
      console.log('--error--', e)
    }
    setLoading(false)
  }

  useEffect(() => {
    if (query) {
      const filterCountryList = countryList.filter(
        (item) =>
          item.en.toLowerCase().includes(query.toLowerCase()) || item.phone_code.includes(query),
      )
      setFilterCountryList(filterCountryList)
    } else {
      setFilterCountryList(countryList)
    }
  }, [query])

  return (
    <Dialog
      show={visible}
      maskBlur={true}
      title={securityInfo?.mobile ? t('security.editPhone') : t('security.addPhone')}
      className="dialog-transfer phone-box"
      onClose={close}
    >
      <div className={`flex flex-col gap-6 ${form.showSelect ? 'show-select' : ''}`}>
        <div className="flex flex-col gap-3 ">
          <div className="information-box pt-5">
            <div className="title mb-2">{t('security.phoneNumber')}</div>
            <div className="country-code-box">
              <div
                className="country-box"
                onClick={() =>
                  setForm((prevForm) => ({ ...prevForm, showSelect: !prevForm.showSelect }))
                }
              >
                <div className="country-flag">
                  <span className={`fi fi-${form.country.country_code}`}></span>
                </div>
                <img className="down" src="/img/dashboard/down.svg" alt="" />
                <span className="country-prefix">{form.country.phone_code}</span>
              </div>
              <div className="input-box">
                <input
                  onClick={() =>
                    setForm((prevForm) => ({
                      ...prevForm,
                      showSelect: !prevForm ? true : false,
                    }))
                  }
                  className="phoneNumberInput"
                  type="number"
                  value={phoneNumber}
                  placeholder="121 234 5678"
                  onChange={(e) => {
                    setPhoneError(false)
                    setPhoneNumber(e.target.value)
                  }}
                  onWheel={(e) => e.target.blur()}
                />
              </div>

              {form.showSelect && (
                <div className="country-code-form">
                  <div className="query-wrapper">
                    <input
                      className="query-input"
                      type="text"
                      maxLength={52}
                      value={query}
                      placeholder={'Search'}
                      onChange={(e) => {
                        setQuery(e.target.value)
                      }}
                    />
                    <SearchIcon className="search-icon" />
                  </div>
                  <div className="country-list">
                    {filterCountryList.map((item) => (
                      <div
                        className="each-country-list"
                        key={item.country_code}
                        onClick={() => changeCountry(item)}
                      >
                        <div className="country-flag">
                          <span className={`fi fi-${item.country_code}`}></span>
                        </div>
                        <div className="country-name">{countryName(item)}</div>
                        <span className="country-prefix">({item.phone_code})</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {phoneError && (
            <div className="text-[#F44C62] text-[14px]">{t('security.phoneError')}</div>
          )}

          <div className="information-box">
            <div className="title mb-2">{t('withdraw.smsVerify')}</div>
            <div className="content">
              <input
                className="sms-input"
                type="number"
                value={smsCode}
                maxLength={6}
                placeholder={t('withdraw.smsVerify')}
                onChange={handleSmsCode}
                onWheel={(e) => e.target.blur()}
              />
              <div className="send-btn" onClick={checkMobile}>
                {lastTime > 0 ? lastTime + 's' : t('security.send')}
              </div>
            </div>
            {codeError && (
              <div className="text-[#F44C62] text-[14px]">{t('withdraw.invalidCode')}</div>
            )}
          </div>
        </div>
        <Button variant="contained" size="large" onClick={smsCodeVerify}>
          {t('trade.confirm')}
        </Button>
      </div>
      <NudexLoading loading={loading} />
    </Dialog>
  )
}

export default PhoneDialog

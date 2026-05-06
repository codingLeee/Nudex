import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'

import NavBar from '@/components/dashboard/components/navbar'
import './style.scss'
import TokenDeposit from '@/components/dashboard/components/deposit/TokenDeposit'
import InscriptionDeposit from '@/components/dashboard/components/deposit/InscriptionDeposit'
import Dialog from '@/components/public/dialog'

export default function DepositDialog(props) {
  const { show = false, onClose, initialToken } = props
  const [tabIdx, setTabIdx] = useState(0)
  const { t } = useTranslation()
  const navList = [t('public.cryptoToken'), t('public.inscriptionToken')]
  useEffect(() => {
    if (initialToken) {
      setTabIdx(initialToken.tabIdx)
    }
  }, [])
  return (
    <Dialog show={show} maskBlur={true} title={''} className="dialog-deposit" onClose={onClose}>
      <div className="content-box">
        <div className="left-box px-[68px] flex flex-col items-center justify-center">
          <div className="flex flex-col text-[28px]">
            {t('depositDialog.bannerText')}
            <br />
            <span className="text-[#FFCE4B] font-normal">{t('deposit.earnUpTo')}</span>
          </div>
          <div className="w-full flex items-end gap-2 mt-5">
            <img className="w-[144px]" src="/img/landingpage/100x.png" alt="100x" />{' '}
            <span className="text-[#FFCE4B] font-bold">{t('deposit.profit')}</span>
          </div>
        </div>
        <div className="right-box">
          <NavBar list={navList} currentIdx={tabIdx} onChange={setTabIdx} className="deposit-nav" />
          {tabIdx === 0 ? (
            <TokenDeposit initialToken={initialToken} inDialog />
          ) : (
            <InscriptionDeposit initialInscription={initialToken} inDialog />
          )}
        </div>
      </div>
    </Dialog>
  )
}

import cs from 'classnames'
import { useTranslation } from 'react-i18next'
import { Accordion, AccordionSummary, AccordionDetails, Typography } from '@mui/material'
import { motion } from 'framer-motion'

import useEnvironmentDetection from '@/hooks/useEnvironmentDetection'

import './FAQ.scss'

const FAQ = () => {
  const { isMobile } = useEnvironmentDetection()
  const { t } = useTranslation()
  const faqs = [
    {
      question: t('new-referral:what-must-my-referrals-do-on-nudex-testnet'),
      answer: t('new-referral:they-must-connect-their-wallet'),
    },
    {
      question: t('new-referral:what-must-my-referrals-do-on-nudex-mainnet'),
      answer: t('new-referral:they-must-complete-at-least-one-trade'),
    },
    {
      question: t('new-referral:when-will-i-receive-my-reward'),
      answer: t('new-referral:rewards-will-be-distributed-after'),
    },
    {
      question: t('new-referral:is-there-a-withdrawal-limit'),
      answer: t('new-referral:yes-you-can-withdraw-a-maximum'),
    },
    {
      question: t('new-referral:how-do-i-invite-friends'),
      answer: t('new-referral:share-your-unique-referral-link'),
    },
    {
      question: t('new-referral:where-can-i-track-my-referrals'),
      answer: t('new-referral:you-can-check-your-progress'),
    },
    {
      question: t('new-referral:can-my-referrals-sign-up-after'),
      answer: t('new-referral:no-they-must-register'),
    },
    {
      question: t('new-referral:what-happens-if-my-referrals-dont-complete'),
      answer: t('new-referral:you-wont-receive-the-referral-reward'),
    },
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: 150 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
      className="w-full"
    >
      <div className={cs('faq-container', { 'faq-container-mobile': isMobile })}>
        <h1>{t('loyalty:faq')}</h1>
        <h2>{t('affiliate:frequently-asked-questions')}</h2>
        <div className="faq-box">
          {faqs.map((term, index) => (
            <Accordion key={index}>
              <AccordionSummary
                expandIcon={
                  <>
                    <div className="open">
                      <img src="/img/affiliate/show.svg" alt="open" />
                    </div>
                    <div className="close">
                      <img src="/img/affiliate/hide.svg" alt="close" />
                    </div>
                  </>
                }
              >
                {term.question}
              </AccordionSummary>
              <AccordionDetails>
                <Typography style={{ whiteSpace: 'pre-line' }}>{term.answer}</Typography>
              </AccordionDetails>
            </Accordion>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

export default FAQ

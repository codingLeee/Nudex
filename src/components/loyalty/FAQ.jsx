import { useTranslation } from 'react-i18next'
import cs from 'classnames'

import NuStarsBox from '@/components/loyalty/NuStarsBox'
import useEnvironmentDetection from '@/hooks/useEnvironmentDetection'

import './FAQ.scss'

const FAQ = () => {
  const { t } = useTranslation()
  const { isMobile } = useEnvironmentDetection()
  const faqs = [
    {
      question: t('loyalty:question1'),
      answer: t('loyalty:answer1'),
    },
    {
      question: t('loyalty:question2'),
      answer: t('loyalty:answer2'),
    },
    {
      question: t('loyalty:question3'),
      answer: t('loyalty:answer3'),
    },
    {
      question: t('loyalty:question4'),
      answer: t('loyalty:answer4'),
    },
    {
      question: t('loyalty:question5'),
      answer: t('loyalty:answer5'),
    },
  ]

  return (
    <NuStarsBox title={t('loyalty:faq')} subtitle={''}>
      <div className={cs('faq-container', { 'faq-container-mobile': isMobile })}>
        {faqs.map((faq, index) => (
          <div key={index} className="faq-item">
            <h3 className="faq-question">
              {index + 1}. {faq.question}
            </h3>
            <p className="faq-answer">{faq.answer}</p>
          </div>
        ))}
      </div>
    </NuStarsBox>
  )
}

export default FAQ

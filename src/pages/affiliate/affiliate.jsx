import { Accordion, AccordionSummary, AccordionDetails, Typography } from '@mui/material'
// import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

import useEnvironmentDetection from '@/hooks/useEnvironmentDetection'
import './affiliate.scss'

const AffiliatePage = () => {
  const { t } = useTranslation()
  const faq = [
    {
      title: t('affiliate:what-is-the-nude'),
      content: t('affiliate:the-nudex-affiliate-program'),
    },
    {
      title: t('affiliate:how-do-i-join-the'),
      content: t('affiliate:the-process-to-join'),
    },
    {
      title: t('affiliate:how-do-i-get-my-commissions'),
      content: t('affiliate:the-system-will-distribute'),
    },
    {
      title: t('affiliate:does-the-program-support'),
      content: t('affiliate:currently-the-nudex-affiliate'),
    },
    {
      title: t('affiliate:how-many-people'),
      content: t('affiliate:there-is-no-limit-you-can'),
    },
  ]
  // const navigate = useNavigate()
  const joinNow = () => {
    // navigate('/affiliate/join')
  }
  const { isMobile } = useEnvironmentDetection()
  return (
    <div id="page-affiliate" className={isMobile ? 'mobile' : ''}>
      <div className={isMobile ? 'basic-outrun-mobile' : 'basic-outrun'}>
        <video className="mp4 mobile" autoPlay muted loop playsInline>
          <source src="/img/affiliate/basic-outrun-mobile.mp4" type="video/mp4" />
        </video>
        <video className="mp4" autoPlay muted loop playsInline>
          <source src="/img/affiliate/basic-outrun.mp4" type="video/mp4" />
        </video>
        <div className="content">
          <div className="left">
            <h1>{t('affiliate:earn-with-nudex-simple')}</h1>
            <div className="mask">
              <h2>{t('affiliate:promote-nudex-effortlessly')}</h2>
              <div onClick={joinNow} className="join">
                <span>{t('public.coming')}</span>
              </div>
            </div>
          </div>
          <div className="right">
            <video className="first-screen" autoPlay muted loop playsInline>
              <source src="/img/affiliate/first-screen.webm" type="video/webm" />
            </video>
          </div>
        </div>
      </div>
      <div className="layer2">
        <div className="why-choose">
          <h1>{t('affiliate:why-choose-nudex-affiliate')}</h1>
          <div className="cards">
            <div className="card">
              <img className="card-hover" src="/img/affiliate/card-hover.png" alt="card-hover" />
              <img
                className="card-img commission"
                src="/img/affiliate/commission.png"
                alt="card-img"
              />
              <div className="card-text">{t('affiliate:high-commission-sharing')}</div>
              <div className="card-tip">{t('affiliate:higher-than-industry-standard')}</div>
            </div>
            <div className="card">
              <img className="card-hover" src="/img/affiliate/card-hover.png" alt="card-hover" />
              <img className="card-img reward" src="/img/affiliate/reward.png" alt="card-img" />
              <div className="card-text">{t('affiliate:diverse-rewards')}</div>
              <div className="card-tip">{t('affiliate:earn-additional-nustars')}</div>
            </div>
            <div className="card">
              <img className="card-hover" src="/img/affiliate/card-hover.png" alt="card-hover" />
              <img className="card-img tool" src="/img/affiliate/tool.png" alt="card-img" />
              <div className="card-text">{t('affiliate:comprehensive-tools')}</div>
              <div className="card-tip">{t('affiliate:launch-an-affiliate-portal-offering')}</div>
            </div>
            <div className="card">
              <img className="card-hover" src="/img/affiliate/card-hover.png" alt="card-hover" />
              <img className="card-img more" src="/img/affiliate/more.png" alt="card-img" />
              <div className="card-text">{t('affiliate:more-for-upcoming')}</div>
              <div className="card-tip">{t('affiliate:more-tools-to-explore-the-world')}</div>
            </div>
          </div>
        </div>
        <div className="three-steps">
          <h1>{t('affiliate:three-steps-for-joining')}</h1>
          <div className="boxs">
            <div className="box">
              <div className="left">
                <div>{t('affiliate:apply-to-join')}</div>
                <span>{t('affiliate:fill-in-basic-information')}</span>
              </div>
              <div className="right">
                <span className="n01">01</span>
              </div>
            </div>
            <div className="box">
              <div className="left">
                <div>{t('affiliate:generate-referral-links')}</div>
                <span>{t('affiliate:create-links-in-the-portal')}</span>
              </div>
              <div className="right">
                <span className="n02">02</span>
              </div>
            </div>
            <div className="box">
              <div className="left">
                <div>{t('affiliate:promote-and-earn')}</div>
                <span>{t('affiliate:share-links-via-social')}</span>
              </div>
              <div className="right ">
                <span className="n03">03</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="join-a-growing">
        <h1>{t('affiliate:join-a-growing-nudex-community')}</h1>
        {isMobile ? (
          <img
            className="growing-mobile"
            src="/img/affiliate/join-a-growing-mobile.svg"
            alt="join-a-growing"
          />
        ) : (
          <img className="growing" src="/img/affiliate/join-a-growing.svg" alt="join-a-growing" />
        )}
      </div>
      <div className="faq-container">
        <h1>{t('loyalty:faq')}</h1>
        <h2>{t('affiliate:frequently-asked-questions')}</h2>
        <div className="faq-box">
          {faq.map((term, index) => (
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
                {term.title}
              </AccordionSummary>
              <AccordionDetails>
                <Typography style={{ whiteSpace: 'pre-line' }}>{term.content}</Typography>
              </AccordionDetails>
            </Accordion>
          ))}
        </div>
      </div>
    </div>
  )
}
export default AffiliatePage

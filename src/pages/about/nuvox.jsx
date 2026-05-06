import { useTranslation } from 'react-i18next'
import { useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'

import useEnvironmentDetection from '@/hooks/useEnvironmentDetection'
import Icon from '@/components/public/icon'
import './nuvox.scss'

const ForkIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="23" height="23" viewBox="0 0 23 23" fill="none">
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M0.816162 20.2202L3.57978 22.9893L11.7969 14.6631L20.0718 22.931L22.816 20.1425L14.545 11.8785L22.5588 3.75833L19.7952 0.989258L11.7775 9.11332L3.70357 1.04617L0.959297 3.8347L9.02938 11.898L0.816162 20.2202Z"
      fill="currentColor"
    />
  </svg>
)

const NuvoxPage = () => {
  const navigate = useNavigate()
  const { t } = useTranslation()
  const { isMobile } = useEnvironmentDetection()
  const [section, setSection] = useState(1)
  const card1Ref = useRef(null)
  const card2Ref = useRef(null)
  const card3Ref = useRef(null)
  const card4Ref = useRef(null)

  const navNext = () => {
    if (!isMobile) {
      card1Ref.current.classList.add(`section${section + 1}`)
      card2Ref.current.classList.add(`section${section + 1}`)
      card3Ref.current.classList.add(`section${section + 1}`)
      card4Ref.current.classList.add(`section${section + 1}`)
    }
    if (section < 4) {
      setSection(section + 1)
      if (isMobile) {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
    }
  }

  const navPrev = () => {
    if (!isMobile) {
      card1Ref.current.classList.remove(`section${section}`)
      card2Ref.current.classList.remove(`section${section}`)
      card3Ref.current.classList.remove(`section${section}`)
      card4Ref.current.classList.remove(`section${section}`)
    }
    if (section > 1) {
      setSection(section - 1)
      if (isMobile) {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
    }
  }

  const toTrade = () => {
    window.NuGA('NuvoxToTrade_Section' + section)
    navigate('/trade')
  }

  return (
    <>
      {isMobile ? (
        <div
          id="mobile-page-nuvox"
          style={{
            backgroundSize: 'cover',
            backgroundImage: `url("/img/nuvox/bg${section % 2 ? 1 : 2}.gif")`,
          }}
        >
          <div className="mobile-chapter-container">
            <div className="mobile-chapter-header">
              <div className="chapter-title">CHAPTER {section}</div>
              <div className="media-box">
                <a
                  className="media"
                  rel="noreferrer"
                  onClick={() => {
                    window.NuGA('Nuvox_Telegram')
                    window.open('https://t.me/nudex_official/32046')
                  }}
                >
                  <Icon name="tg" height={15} width={19} />
                </a>
                <a
                  className="media"
                  rel="noreferrer"
                  onClick={() => {
                    window.NuGA('Nuvox_X')
                    window.open('https://x.com/NuvoxBull')
                  }}
                >
                  <Icon name="x" height={17} width={18} />
                </a>
              </div>
            </div>

            <div className="mobile-chapter-content-container">
              {section === 1 && (
                <div className="mobile-chapter-content">
                  <div className="image-container">
                    <img src="/img/nuvox/1-1.png" alt="Calfy" className="main-image" />
                  </div>
                  <div className="text-card">
                    <div className="text-header">
                      <ForkIcon />
                    </div>
                    <div className="text-content">
                      <p>
                        Calfy was just another degen grinding in the crypto trenches, chasing that
                        sweet financial freedom.
                      </p>
                      <p>No diamond hand legacy—just a pleb trapped in fiat's rusty cages.</p>
                    </div>
                  </div>
                  <div className="image-container">
                    <img
                      src="/img/nuvox/1-2.png"
                      alt="Calfy with businessmen"
                      className="second-image"
                    />
                  </div>
                  <div className="text-card">
                    <div className="text-header">
                      <ForkIcon />
                    </div>
                    <div className="text-content">
                      <p>CEXs held his funds, hostage, with high fees and slow trades.</p>
                      <p>He's hungrier than a bear market maxi for a better way.</p>
                    </div>
                  </div>
                </div>
              )}

              {section === 2 && (
                <div className="mobile-chapter-content">
                  <div className="image-container">
                    <img
                      src="/img/nuvox/2-1.png"
                      alt="Calfy with trading screens"
                      className="main-image"
                    />
                  </div>
                  <div className="text-card">
                    <div className="text-header">
                      <ForkIcon />
                    </div>
                    <div className="text-content">
                      <p>
                        Then he faced all these crypto exchanges with limited asset chains and gas
                        fees that'd make Vitalik blush.
                      </p>
                      <p>And chain? So many of them: Solana? Ethereum?</p>
                    </div>
                  </div>
                  <div className="image-container">
                    <img src="/img/nuvox/2-2.png" alt="Hands with Calfy" className="second-image" />
                  </div>
                  <div className="text-container">
                    <div className="text-card">
                      <div className="text-header">
                        <ForkIcon />
                      </div>
                      <div className="text-content">
                        <p>
                          Anyway, he went all in. He tried copy trading, spot trading, futures,
                          derivatives, and even dipped his toes into memecoin farming.
                        </p>
                        <p>This degen really did it all!</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {section === 3 && (
                <div className="mobile-chapter-content">
                  <div className="image-container">
                    <img
                      src="/img/nuvox/3-1.png"
                      alt="NuDEX logo with Calfy"
                      className="main-image"
                    />
                  </div>
                  <div className="text-container">
                    <div className="text-card card-3">
                      <div className="text-header">
                        <ForkIcon />
                      </div>
                      <div className="text-content">
                        <p>But then, one day... BOOM!</p>
                        <p>
                          Calfy stumbles upon NuDEX. And let me tell you, it was love at first
                          sight!
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="image-container">
                    <img
                      src="/img/nuvox/3-2.png"
                      alt="Calfy transforming to Nuvox"
                      className="second-image"
                    />
                  </div>
                  <div className="text-card card-3">
                    <div className="text-header">
                      <ForkIcon />
                    </div>
                    <div className="text-content">
                      <p>
                        The moment he connected his wallet without any hassle, something magical
                        happened...
                      </p>
                      <p>In a flash, our boy Calfy transformed into Nuvox, the cyberbull!</p>
                    </div>
                  </div>
                </div>
              )}

              {section === 4 && (
                <div className="mobile-chapter-content last-chapter">
                  <div className="nu-card">
                    <img className="nu" src="/img/nuvox/nu-cup.png" alt="Nuvox cyberbull" />
                    <div className="text-header">
                      <ForkIcon />
                    </div>
                    <div className="text-content">
                      <p>Get on it! But hey don't be stingy!!</p>
                      <p>Solo means lonely, get your friends in now!</p>
                    </div>
                  </div>
                  <div className="image-container">
                    <img src="/img/nuvox/pets.png" alt="Animal friends" className="second-image" />
                  </div>
                  <div className="text-container">
                    <div className="text-card">
                      <div className="text-header">
                        <ForkIcon />
                      </div>
                      <div className="text-content">
                        <p>Calfy's now Nuvox—a jacked cyberbull crushing fiat ruins!</p>
                        <p>
                          Why settle for being a weak little calf when you can be the next Nuvox, am
                          I right?
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="mobile-navigation">
              <div
                className={`nav nav-left ${section <= 1 ? 'disabled' : ''}`}
                onClick={navPrev}
              ></div>
              <div className="trade-now-button" onClick={toTrade}>
                <span>Trade Now</span>
              </div>
              <div
                className={`nav nav-right ${section >= 4 ? 'disabled' : ''}`}
                onClick={navNext}
              ></div>
            </div>
          </div>
        </div>
      ) : (
        <div id="page-nuvox">
          <main style={{ backgroundImage: `url("/img/nuvox/bg-${section % 2 ? 1 : 2}.gif")` }}>
            <div className="nuvox-title">Chapter {section}</div>
            <div
              className={`nav nav-left ${section <= 1 ? 'disabled' : ''}`}
              onClick={navPrev}
            ></div>
            <div
              className={`nav nav-right ${section >= 4 ? 'disabled' : ''}`}
              onClick={navNext}
            ></div>
            <div className="media-box">
              <a
                className="media"
                rel="noreferrer"
                onClick={() => {
                  window.NuGA('Nuvox_Telegram')
                  window.open('https://t.me/nudex_official/32046')
                }}
              >
                <Icon name="tg" height={21} width={27} />
              </a>
              <a
                className="media"
                rel="noreferrer"
                onClick={() => {
                  window.NuGA('Nuvox_X')
                  window.open('https://x.com/NuvoxBull')
                }}
              >
                <Icon name="x" height={21} width={24} />
              </a>
            </div>

            <div ref={card1Ref} className="card1 text-box">
              <div className="text-bar">
                <ForkIcon />
              </div>
              <div className="content">
                {section === 2 ? (
                  <>
                    <div>
                      Then he faced all these crypto exchanges with limited asset chains and gas
                      fees that’d make Vitalik blush.
                    </div>
                    <div>And chain? So many of them: Solana? Ethereum?</div>
                    <div className="join" onClick={toTrade}>
                      <span>Trade Now</span>
                    </div>
                  </>
                ) : section === 3 ? (
                  <>
                    <div>
                      The moment he connected his wallet without any hassle, something magical
                      happened…
                    </div>
                    <div>In a flash, our boy Calfy transformed into Nuvox, the cyberbull!</div>
                    <div className="join" onClick={toTrade}>
                      <span>Trade Now</span>
                    </div>
                  </>
                ) : section === 4 ? (
                  <>
                    <div>Calfy's now Nuvox—a jacked cyberbull crushing fiat ruins!</div>
                    <div style={{ marginBottom: '48px' }}>
                      Why settle for being a weak little calf when you can be the next Nuvox, am I
                      right?
                    </div>
                  </>
                ) : (
                  <>
                    <div>
                      Calfy was just another degen grinding in the crypto trenches, chasing that
                      sweet financial freedom.
                    </div>
                    <div style={{ marginBottom: '44px' }}>
                      No diamond hand legacy—just a pleb trapped in fiat’s rusty cages.
                    </div>
                  </>
                )}
              </div>
            </div>

            <div ref={card2Ref} className="card2 text-box">
              <div className="text-bar">
                <ForkIcon />
              </div>
              <div className="content">
                {section === 2 ? (
                  <>
                    <div>
                      Anyway, he went all in. He tried copy trading, spot trading, futures,
                      derivatives, and even dipped his toes into memecoin farming.
                    </div>
                    <div style={{ marginBottom: '36px' }}>This degen really did it all!</div>
                  </>
                ) : section === 3 ? (
                  <>
                    <div>But then, one day... BOOM! </div>
                    <div style={{ marginBottom: '38px' }}>
                      Calfy stumbles upon NuDEX. And let me tell you, it was love at first sight!
                    </div>
                  </>
                ) : section === 4 ? (
                  <>
                    <div>Get on it!</div>
                    <div>But hey don’t be stingy!!</div>
                    <div>Solo means lonely, get your friends in now!</div>
                    <div className="join" onClick={toTrade}>
                      <span>Trade Now</span>
                    </div>
                  </>
                ) : (
                  <>
                    <div>CEXs held his funds, hostage, with high fees and slow trades.</div>
                    <div>He’s hungrier than a bear market maxi for a better way.</div>
                    <div className="join" onClick={toTrade}>
                      <span>Trade Now</span>
                    </div>
                  </>
                )}
              </div>
            </div>

            <div ref={card3Ref} className="card3 image-box">
              <img src={`/img/nuvox/${section}-1.png`} alt="image" />
            </div>

            <div ref={card4Ref} className="card4 image-box">
              <img src={`/img/nuvox/${section}-2.png`} alt="image" />
            </div>

            {section === 4 && (
              <>
                <img
                  className="absolute"
                  style={{ top: '190px', left: '151px' }}
                  src="/img/nuvox/cup.gif"
                  alt="cup"
                />
                <img
                  className="absolute"
                  style={{ top: '547px', left: '805px' }}
                  src="/img/nuvox/pets.png"
                  alt="pets"
                />
                <img
                  className="absolute"
                  style={{ bottom: '-92px', left: '380px' }}
                  src="/img/nuvox/4.png"
                  alt="cyber bull"
                />
              </>
            )}
          </main>
        </div>
      )}
    </>
  )
}
export default NuvoxPage

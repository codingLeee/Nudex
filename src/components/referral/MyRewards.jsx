import './MyRewards.scss'
import { useState } from 'react'
import { Button } from '@mui/material'

const MyRewards = () => {
  const [tabIndex, setTabIndex] = useState(1)
  const tabList = [
    {
      content: 'Point',
      tip: 'NDP(NuDEX Points) is a points system released by the NuDEX platform. After NuDEX launches tokens, points and tokens can be exchanged 1:1.',
    },
    {
      content: 'NFT',
      tip: 'Exclusive NFT, you can trade it',
    },
    {
      content: 'Rebate',
      tip: 'Rebates can be used to offset transaction fees',
    },
    {
      content: 'milestone reward',
      tip: 'We will contact you via email or customer service if you receive milestone rewards. You will be the most important part of NuDEX.',
    },
  ]
  const nftList = [
    {
      imgUrl: '/img/landingPage/potential-bg2.png',
      id: '#9488',
      name: 'Bored Ape Yacht Club',
      time: '2024-03-01 09:56:47',
      tradable: true,
    },
    {
      imgUrl: '/img/landingPage/potential-bg2.png',
      id: '#4677',
      name: 'Bored Ape Yacht Club',
      time: '2024-03-01 09:56:47',
      tradable: true,
    },
    {
      imgUrl: '/img/landingPage/potential-bg2.png',
      id: '#8654',
      name: 'Bored Ape Yacht Club',
      time: '2024-03-01 09:56:47',
      tradable: false,
    },
    {
      imgUrl: '/img/landingPage/potential-bg2.png',
      id: '#8654',
      name: 'Bored Ape Yacht Club',
      time: '2024-03-01 09:56:47',
      tradable: false,
    },
    {
      imgUrl: '/img/landingPage/potential-bg2.png',
      id: '#8654',
      name: 'Bored Ape Yacht Club',
      time: '2024-03-01 09:56:47',
      tradable: false,
    },
    {
      imgUrl: '/img/landingPage/potential-bg2.png',
      id: '#8654',
      name: 'Bored Ape Yacht Club',
      time: '2024-03-01 09:56:47',
      tradable: false,
    },
  ]
  return (
    <div className="my-rewards">
      <div className="title">My Rewards</div>
      <div className="tab-box">
        {tabList.map((e, index) => (
          <div
            key={index}
            className={['tab', tabIndex === index ? 'active' : ''].join(' ')}
            onClick={() => setTabIndex(index)}
          >
            {e.content}
          </div>
        ))}
      </div>
      <div className="tip-box">
        <img src="/img/referral/info.svg" alt="info" />
        <div>{tabList[tabIndex].tip}</div>
      </div>
      {tabIndex === 1 && (
        <div className="nft-list">
          {nftList.map((nft, index) => (
            <div key={index} className="nft-item">
              <img src={nft.imgUrl} alt={nft.name} className="nft-image" />
              <div className="nft-info">
                <div className="nft-id">{nft.id}</div>
                <div className="nft-name">{nft.name}</div>
                <div className="nft-time">Get Time: {nft.time}</div>
              </div>
              <Button
                className={`nft-trade-btn ${nft.tradable ? 'tradeable' : 'traded'}`}
                disabled={!nft.tradable}
              >
                {nft.tradable ? 'Trade' : 'Traded'}
              </Button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default MyRewards

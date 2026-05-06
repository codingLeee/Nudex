import TokenTable from './TokenTable'
import TokenRow from './TokenRow'

const tokens = [
  {
    symbol: 'ETH',
    tokenAddress: '0x41f8E71dE891cBE7aBF52581798E1467C8dACa97',
    amount: 0.83,
  },
  {
    symbol: 'STRK',
    tokenAddress: '0x30314efEdE24fe55f03C7D5777b11f0fCe370Ec8',
    amount: 4820,
  },
  {
    symbol: 'BTC',
    tokenAddress: '0xeD73267094c9130f22A74c6Ed022674Bf43c2689',
    amount: 0.0315,
  },
  {
    symbol: 'BNB',
    tokenAddress: '0x77A74127823acd6D23FbB876E61fe4DbE7A242e3',
    amount: 4.5,
  },
  {
    symbol: 'CAKE',
    tokenAddress: '0x7aAdc3106D9A05eFd389f6DeD510095Abf663Da6',
    amount: 968,
  },
  {
    symbol: 'PEPE',
    tokenAddress: '0x3A35daF4afE0F46F15aFB9c2CEc651BdCe77ac42',
    amount: 153000000,
  },
  {
    symbol: 'SCR',
    tokenAddress: '0x2F1c132BCD96Af3183785c7c8520809Ea3c6249D',
    amount: 3600,
  },
  {
    symbol: 'SUI',
    tokenAddress: '0x124009793d372b804f9E1B127f903B2a3FA8190C',
    amount: 850,
  },
  {
    symbol: 'XRP',
    tokenAddress: '0xAa10657D2b34782c82Acf0BAf5B0f5188af8F04c',
    amount: 2000,
  },
  {
    symbol: 'SOL',
    tokenAddress: '0x43ac4117a261427DE321CfB6a1116564Ecc78cC4',
    amount: 13,
  },
  {
    symbol: 'TIA',
    tokenAddress: '0x676e52507e0C2f79aa72fbD09e77599eFD429E22',
    amount: 360,
  },
  {
    symbol: 'ATOM',
    tokenAddress: '0x74A770daB3D301f194662429f68B3Ac29B0862b2',
    amount: 370,
  },
  {
    symbol: 'DOGE',
    tokenAddress: '0x37CdDc6D30B2fCDe65Dd4794FF387D96A177Be74',
    amount: 7600,
  },
  {
    symbol: 'AVAX',
    tokenAddress: '0x0cCbd80Ec5540f525aC5f01378ad4c94f7360Da9',
    amount: 70,
  },
  {
    symbol: 'TEST',
    tokenAddress: '0xB0fb15A27A801033BAafDd86240A48fDB50A1312',
    amount: 10,
  },
  {
    symbol: 'TEST5',
    tokenAddress: '0x1a53224e81787a9554cBf67b29A50594815Cf067',
    amount: 10,
  },
  {
    symbol: 'TEST8',
    tokenAddress: '0xF363381ac461019C39a01161b70648503004E8af',
    amount: 10,
  },
  {
    symbol: 'TEST10',
    tokenAddress: '0xf1A69D8847976A323d73e80ca5175e4D2E78Ce43',
    amount: 10,
  },
]

export default function ClaimTokens({ metisBalance }) {
  return (
    <TokenTable>
      {tokens.map((token) => (
        <TokenRow
          key={token.symbol}
          symbol={token.symbol}
          tokenAddress={token.tokenAddress}
          amount={token.amount}
          metisBalance={metisBalance}
          claimButtonId={`claim-${token.symbol}`}
        />
      ))}
    </TokenTable>
  )
}

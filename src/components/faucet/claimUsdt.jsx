import TokenTable from './TokenTable'
import TokenRow from './TokenRow'

const tokenContractAddress = '0xF90685c2e759af030ba85751debBb87e7B01A0AE'

export default function ClaimUsdt({ metisBalance }) {
  return (
    <TokenTable>
      <TokenRow
        symbol="USDT"
        tokenAddress={tokenContractAddress}
        amount={3000}
        metisBalance={metisBalance}
        claimButtonId="claim-usdt"
      />
    </TokenTable>
  )
}

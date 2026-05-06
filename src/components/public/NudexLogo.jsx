import Logo from '../../assets/img/LogoOfficial.svg'
import LogoTestnet from '../../assets/img/LogoTestnet.svg'

const TESTNET = import.meta.env.VITE_NETWORK === 'testnet'

export default function NudexLogo(props) {
  const Component = TESTNET ? LogoTestnet : Logo
  return <Component {...props} />
}

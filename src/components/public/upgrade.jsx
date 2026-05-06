import { useTranslation } from 'react-i18next'
import WarningIcon from '@mui/icons-material/ErrorOutline'

import './upgrade.scss'
import useEnvironmentDetection from '@/hooks/useEnvironmentDetection'

export default function UpgradeTip() {
  const { t } = useTranslation()
  const { isMobile } = useEnvironmentDetection()
  return (
    <div className="upgrade-tip" style={{ marginTop: isMobile ? 77 : 0 }}>
      <WarningIcon fontSize="small" color="warning" />
      {t('public.upgrade-tip')}
    </div>
  )
}

import { Button } from '@mui/material'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

import ReferralCodeTable from '@/components/affiliate-portal/promotion-tools/ReferralCodeTable'
import ReferralCodeCreate from '@/components/affiliate-portal/promotion-tools/ReferralCodeCreate'

const PromotionReferralCode = () => {
  const [updateNonce, setUpdateNonce] = useState(1)
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()
  return (
    <div className="affiliate-portal">
      <h1>
        <div>Referral Code</div>
        <div className="top-btn-box">
          <Button variant="contained" onClick={() => setOpen(true)}>
            Create
          </Button>
          <Button
            variant="outlined"
            sx={{ color: '#fff' }}
            onClick={() => navigate('/affiliate-portal/my-performance/referral-code')}
          >
            Performance
          </Button>
        </div>
      </h1>

      <ReferralCodeTable updateNonce={updateNonce} />
      <ReferralCodeCreate
        open={open}
        onClose={(update) => {
          setOpen(false)
          if (update === true) setUpdateNonce(updateNonce + 1)
        }}
      />
    </div>
  )
}

export default PromotionReferralCode

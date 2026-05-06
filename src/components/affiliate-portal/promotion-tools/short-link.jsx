import { Button } from '@mui/material'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

import ShortLinkTable from '@/components/affiliate-portal/promotion-tools/ShortLinkTable'
import ShortLinkCreate from '@/components/affiliate-portal/promotion-tools/ShortLinkCreate'

const PromotionShortLink = () => {
  const [updateNonce, setUpdateNonce] = useState(1)
  const [openCreate, setOpenCreate] = useState(false)

  const navigate = useNavigate()
  return (
    <div className="affiliate-portal">
      <h1>
        <div>Short Link</div>
        <div className="top-btn-box">
          <Button variant="contained" onClick={() => setOpenCreate(true)}>
            Create
          </Button>
          <Button
            variant="outlined"
            sx={{ color: '#fff' }}
            onClick={() => navigate('/affiliate-portal/my-performance/short-link')}
          >
            Performance
          </Button>
        </div>
      </h1>

      <ShortLinkTable updateNonce={updateNonce} />
      <ShortLinkCreate
        open={openCreate}
        onClose={(update) => {
          setOpenCreate(false)
          if (update === true) setUpdateNonce(updateNonce + 1)
        }}
      />
    </div>
  )
}

export default PromotionShortLink

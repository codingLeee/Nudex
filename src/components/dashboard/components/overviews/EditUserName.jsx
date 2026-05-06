import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Button, Box, Typography } from '@mui/material'

import Dialog from '@/components/public/dialog'
import useToast from '@/hooks/useToast'
import { updateDisplayName } from '@/apis/index.js'
import useUserStore from '@/models/useUserStore.js'

const EditUserNameDialog = (props) => {
  const { t } = useTranslation()
  const { visible, close, oldName } = props
  const [name, setName] = useState('')
  const [nameError] = useState(false)
  const toast = useToast()
  const initUserInfo = useUserStore((state) => state.initUserInfo)

  useEffect(() => {
    setName(oldName)
  }, [oldName])
  const changeName = async () => {
    if (nameError) {
      return null
    }

    try {
      const res = await updateDisplayName({
        displayName: name,
      })
      if (res) {
        close()
        initUserInfo()
      } else {
        toast.error(t('toast.error'))
      }
    } catch (e) {
      toast.error(e.msg)
    }
  }

  // const check = (val) => {
  //   const lastOne = val.slice(-1)
  //   console.log('--lastOne--', lastOne)
  //   if (val.length < 4) {
  //     return true
  //   }
  //   if (val.length > 20) {
  //     return true
  //   }
  //   if (!(commonEnum.ALL_LETTERS_LIST + commonEnum.NUMBER_LIST + '_').includes(lastOne)) {
  //     return true
  //   }
  //   return false
  // }

  return (
    <Dialog
      show={visible}
      maskBlur={true}
      title={t('dashboard.editDisplayName')}
      className="dialog-transfer phone-box"
      onClose={close}
    >
      <Box>
        <Box
          sx={{
            marginBottom: '10px',
          }}
        >
          <Typography color="secondary" mb={1} mt={2}>
            {t('dashboard.displayName')}
          </Typography>
          <Box className="content mb-2">
            <input
              className="w-full h-12 border-0 rounded-lg px-5  focus:outline-none"
              type="text"
              style={{ paddingRight: '20px' }}
              value={name}
              onBlur={() => {
                // setNameError(check(e.target.value))
              }}
              onChange={(e) => {
                const val = e.target.value
                if (val.length > 40) {
                  return null
                }
                // setNameError(check(val))
                setName(val)
              }}
            />
          </Box>
          {/*{nameError && (*/}
          {/*  <div className="text-[#F44C62] text-[14px]">{t('dashboard.displayNameRules')}</div>*/}
          {/*)}*/}
        </Box>
        <Button size="large" onClick={changeName} variant="contained" fullWidth sx={{ mt: 2 }}>
          {t('trade.confirm')}
        </Button>
      </Box>
    </Dialog>
  )
}

export default EditUserNameDialog

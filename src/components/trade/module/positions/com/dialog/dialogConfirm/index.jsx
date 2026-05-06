import { useLanguage } from '@/language'
import Dialog from '@/components/public/dialog'
import Button from '@/components/trade/components/button'

export default function DialogConfirm({ show, handleClose, title, tips, handleConfirm }) {
  const multiLanguage = useLanguage()
  return (
    <Dialog
      show={show}
      mask={true}
      title={title}
      className="dialog-positions-ctr"
      onClose={handleClose}
    >
      <div className="cancel-all-tips">{tips}</div>
      <div className="flex-dialog-line">
        <Button
          type="operate"
          txt={multiLanguage('btnConfirm')}
          className="dialog-operate-btn"
          needLoading={true}
          onClick={handleConfirm}
        />
        <Button
          type="normal"
          txt={multiLanguage('btnCancel')}
          className="dialog-operate-btn"
          onClick={handleClose}
        />
      </div>
    </Dialog>
  )
}

export let ENUM_menus
;(function (ENUM_menus) {
  ENUM_menus[(ENUM_menus['overview'] = 0)] = 'overview'
  ENUM_menus[(ENUM_menus['contracts'] = 1)] = 'contracts'
  ENUM_menus[(ENUM_menus['balance'] = 2)] = 'balance'
  ENUM_menus[(ENUM_menus['order'] = 3)] = 'order'
  ENUM_menus[(ENUM_menus['transfers'] = 4)] = 'transfers'
  ENUM_menus[(ENUM_menus['funding'] = 5)] = 'funding'
  ENUM_menus[(ENUM_menus['rewards'] = 6)] = 'rewards'
})(ENUM_menus || (ENUM_menus = {}))
export const TYPE_positions = ['Open Orders', 'Positions', 'orderHistory']
/** 状态列表 */
export const STATUS_OPTIONS = [
  // {id: 'PENDING', value: 'PENDING'},
  { id: 'OPEN', value: 'OPEN' },
  { id: 'FILLED', value: 'FILLED' },
  { id: 'CANCELED', value: 'CANCELED' },
  { id: 'UNTRIGGERED', value: 'UNTRIGGERED' },
]
/** 订单类型  未知，限价，市价，条件限价，条件市价，追踪止损*/
export const ORDER_TYPE_OPTIONS = [
  // {id: 'UNKNOWN_ORDER_TYPE', value: 'UNKNOWN_ORDER_TYPE'},
  { id: 'LIMIT', value: 'LIMIT' },
  { id: 'MARKET', value: 'MARKET' },
  // { id: 'STOP_LIMIT', value: 'STOP_LIMIT' },
  // { id: 'STOP_MARKET', value: 'STOP_MARKET' },
  // { id: 'TAKE_PROFIT_LIMIT', value: 'TAKE_PROFIT_LIMIT' },
  // { id: 'TAKE_PROFIT_MARKET', value: 'TAKE_PROFIT_MARKET' },
  { id: 'CONDITIONAL_LIMIT', value: 'CONDITIONAL_LIMIT' },
  { id: 'CONDITIONAL_MARKET', value: 'CONDITIONAL_MARKET' },
  // {id: 'TRAILING_STOP', value: 'TRAILING_STOP'},
]
/** SIDE LIST */
export const SIDE_OPTIONS = [
  { id: 'SELL', value: 'SELL' },
  { id: 'BUY', value: 'BUY' },
]
/** action options */
export const ACTION_OPTIONS = [
  { id: 'DEPOSIT', value: 'DEPOSIT' },
  { id: 'WITHDRAW', value: 'WITHDRAW' },
  { id: 'REWARD', value: 'REWARD_transfer' },
  { id: 'REBATE', value: 'REBATE_transfer' },
  // {id: 'FAST_WITHDRAW', value: 'FAST_WITHDRAW'},
]
export const getStatusType = (item) => {
  // item.internalStatus: "UNKNOWN_CROSS_WITHDRAW_INTERNAL_STATUS"
  let ifForceSuccessByCrossChainWithdraw
  if (item?.isFastCrossWithdraw) {
    if (
      item?.internalStatus === 'INTERNAL_CROSS_WITHDRAW_SUCCESS_L1_FINISHED' &&
      (item?.status === 'PENDING_CROSS_WITHDRAW_L1_CONFIRMING' ||
        item?.status === 'CROSS_WITHDRAW_SUCCESS')
    ) {
      ifForceSuccessByCrossChainWithdraw = 'SUCCESS'
    }
    if (
      item?.internalStatus === 'INTERNAL_CROSS_WITHDRAW_SUCCESS_L2_APPROVED' &&
      item?.status === 'CROSS_WITHDRAW_SUCCESS'
    ) {
      ifForceSuccessByCrossChainWithdraw = 'SUCCESS'
    }
  }
  // 快速跨链提现第一笔强制成功
  // const ifForceSuccessByCrossChainWithdraw =
  // item?.status === 'PENDING_CROSS_WITHDRAW_L1_CONFIRMING' && item?.isFastCrossWithdraw ? 'SUCCESS' : false;
  const status = item.status || ''
  const statusMamager = {
    // 充值状态
    UNKNOWN_DEPOSIT_STATUS: 'UNKNOWN_ORDER_TYPE',
    PENDING_L1_CREATING: 'PENDING',
    PENDING_RISK_CHECKING: item.type === 'WITHDRAW' ? 'sure.pending' : 'PENDING',
    PENDING_CENSORING: item.type === 'WITHDRAW' ? 'sure.pending' : 'PENDING',
    SUCCESS: 'SUCCESS',
    SUCCESS_L2_APPROVED: 'SUCCESS',
    CANCELED: 'CANCELED',
    FAILED_RISK_CHECK_FAILURE: 'Failed',
    FAILED_CENSOR_FAILURE: 'Failed',
    FAILED_L2_REJECTED: 'Failed',
    // 提币状态
    UNKNOWN_WITHDRAW_STATUS: 'UNKNOWN_ORDER_TYPE',
    PENDING_L2_APPROVING: 'sure.pending',
    PENDING_L1_CONFIRMING: 'sure.pending',
    PENDING_L1_WITHDRAWING: 'Confirmed_Withdrawing',
    // 跨链提币状态
    UNKNOWN_CROSS_WITHDRAW_STATUS: 'UNKNOWN_ORDER_TYPE',
    PENDING_CROSS_WITHDRAW_CHECKING: 'process.pending',
    SUCCESS_CROSS_WITHDRAW_SUBMIT_CENSOR: 'process.pending',
    PENDING_CROSS_WITHDRAW__CENSOR_CHECKING_ACCOUNT: 'process.pending',
    PENDING_CROSS_WITHDRAW_CENSORING: 'process.pending',
    PENDING_CROSS_WITHDRAW_L2_APPROVING: 'process.pending',
    PENDING_CROSS_WITHDRAW_L1_SUBMIT: 'process.pending',
    PENDING_CROSS_WITHDRAW_L1_CONFIRMING: 'process.pending',
    CROSS_WITHDRAW_SUCCESS: 'SUCCESS',
    FAILED_CROSS_WITHDRAW_TRANSFER_REJECTED: 'Failed',
    FAILED_CROSS_WITHDRAW__CENSOR_CHECKING_ACCOUNT_REJECTED: 'Failed',
    FAILED_CROSS_WITHDRAW_CENSORING: 'Failed',
    FAILED_CROSS_L2_REJECTED: 'Failed',
    FAILED_CROSS_WITHDRAW_L1_SUBMIT_REJECTED: 'Failed',
    FAILED_CROSS_WITHDRAW_L1_REJECTED: 'Failed',
    // 跨链充币状态
    UNKNOWN_CROSS_DEPOSIT_STATUS: 'UNKNOWN_ORDER_TYPE',
    PENDING_CROSS_DEPOSIT_L1_CREATING: 'PENDING',
    PENDING_CROSS_DEPOSIT_L2_TRIGGER: 'PENDING',
    PENDING_CROSS_DEPOSIT_CENSOR_CHECKING: 'PENDING',
    SUCCESS_CROSS_DEPOSIT_SUBMIT_CENSOR: 'PENDING',
    PENDING_CROSS_DEPOSIT_CENSOR_CHECKING_ACCOUNT: 'PENDING',
    PENDING_CROSS_DEPOSIT_CENSORING: 'PENDING',
    PENDING_CROSS_DEPOSIT_L2_APPROVING: 'SUCCESS',
    CROSS_DEPOSIT_SUCCESS: 'SUCCESS',
    FAILED_CROSS_DEPOSIT_TRANSFER_REJECTED: 'Failed',
    FAILED_CROSS_DEPOSIT_CENSOR_CHECKING_ACCOUNT_REJECTED: 'Failed',
    CROSS_DEPOSIT_CENSORING: 'Failed',
    // 快速提币状态
    FAST_WITHDRAW_STATUS: 'UNKNOWN_ORDER_TYPE',
    FAST_WITHDRAW_CENSORING_SUBMIT: 'PENDING',
    FAST_WITHDRAW_L1_SUBMIT: 'PENDING',
    FAST_WITHDRAW_L1_CONFIRMING: 'PENDING',
    FAST_WITHDRAW_CENSORING_CONFIRMING: 'PENDING',
    FAST_WITHDRAW_L2_APPROVING: 'PENDING',
    FAST_WITHDRAW_SUCCESS: 'SUCCESS',
    FAILED_FAST_WITHDRAW_CENSORING_SUBMIT_REJECTED: 'Failed',
    FAILED_FAST_WITHDRAW_L1_REJECTED: 'Failed',
    FAILED_FAST_WITHDRAW_CENSORING_REJECTED: 'Failed',
    FAILED_FAST_WITHDRAW_L2_REJECTED: 'Failed',
    PENDING_FAST_WITHDRAW_L1_CONFIRMING: 'PENDING',
    PENDING_FAST_WITHDRAW_L2_APPROVING: 'SUCCESS',
    UNKNOWN_FAST_WITHDRAW_STATUS: 'UNKNOWN_ORDER_TYPE',
    PENDING_FAST_WITHDRAW_CHECKING: 'PENDING',
    PENDING_FAST_WITHDRAW_SUBMIT: 'PENDING',
    PENDING_FAST_WITHDRAW_CHECKING_ACCOUNT: 'PENDING',
    PENDING_FAST_WITHDRAW_CENSORING: 'PENDING',
    PENDING_FAST_WITHDRAW_L1_SUBMIT: 'PENDING',
    PENDING_FAST_WITHDRAW_CENSORING_CONFIRMING: 'PENDING',
    FAILED_FAST_WITHDRAW_TRANSFER_REJECTED: 'Failed',
    FAILED_FAST_WITHDRAW_CHECKING_ACCOUNT_REJECTED: 'Failed',
    FAILED_FAST_WITHDRAW_CENSORING: 'Failed',
    FAILED_FAST_WITHDRAW_L1_SUBMIB_REJECTED: 'Failed',
    PENDING_FAST_WITHDRAW_RISK_CHECKING: 'PENDING',
    PENDING_FAST_WITHDRAW_L1_TRY: 'PENDING',
    PENDING_FAST_WITHDRAW_L1_CONFIRM: 'PENDING',
    FAILED_FAST_WITHDRAW_RISK_CHECK_FAILURE: 'Failed',
    FAILED_FAST_WITHDRAW_L1_TRY_REJECTED: 'Failed',
    FAILED_FAST_WITHDRAW_L1_CONFIRM_REJECTED: 'Failed',
  }
  return ifForceSuccessByCrossChainWithdraw || statusMamager[status]
}

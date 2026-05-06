import XLocalStore from '@/components/trade/utils/funcs/localStore'

const localKey = 'l2dex.global.stores'
const tradeStore = new XLocalStore(localKey)
export const setStoreItem = tradeStore.setStoreItem
export const getStoreItem = tradeStore.getStoreItem
export const rmStoreItem = tradeStore.rmStoreItem

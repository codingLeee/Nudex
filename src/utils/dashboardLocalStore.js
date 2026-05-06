import XLocalStore from '@/components/trade/utils/funcs/localStore'

const localKey = 'l2dex.dashboard.stores'
const dashboardStore = new XLocalStore(localKey)
export const setStoreItem = dashboardStore.setStoreItem
export const getStoreItem = dashboardStore.getStoreItem
export const rmStoreItem = dashboardStore.rmStoreItem

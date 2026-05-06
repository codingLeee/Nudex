import { create } from 'zustand'

import axiosApi from '@/utils/axios'

const pageSize = 1000

export const NotificationType = [
  {
    type: 'announcement',
    text: 'System Notification',
  },
  {
    type: 'transcations',
    text: 'Transactions',
  },
  {
    type: 'login',
    text: 'Login dynamics',
  },
]

export const useNotificationStore = create((set, get) => ({
  loginList: [],
  transactionList: [],
  announcementList: [],
  setItem: (key, value) => set((state) => ({ ...state, [key]: value })),
  async getNotification(msgType) {
    const res = await axiosApi.referralApi({
      method: 'GET',
      url: '/api/notifycation/getNotifycation',
      params: { pageSize, pageIndex: 1, msgType },
    })
    if (res.code === 200) {
      const list = res.data?.Datas
      if (Array.isArray(list)) {
        if (msgType === 'login') {
          set({ loginList: list })
        } else if (msgType === 'transcations') {
          set({ transactionList: list })
        } else if (msgType === 'announcement') {
          set({ announcementList: list })
        }
      }
    }
  },
  initNotification() {
    // get().getNotification('login')
    // get().getNotification('transcations')
    get().getNotification('announcement')

    const connectSSE = () => {
      const referralToken = localStorage.getItem('referralToken')
      const eventSource = new EventSource(
        axiosApi.referralApi.getUri() + '/api/sse/?Authorization=' + referralToken,
      )
      eventSource.onopen = () => {
        console.log('SSE connection established')
      }
      eventSource.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data)
          if (data.type === 'announcement') {
            get().getNotification('announcement')
          }
        } catch (error) {
          console.error('Failed to parse SSE message:', error)
        }
      }
      eventSource.onerror = (error) => {
        console.error('SSE connection error:', error)
        eventSource.close()
        setTimeout(connectSSE, 5000)
      }
      return eventSource
    }
    connectSSE()
  },
  readNotification(msgId) {
    axiosApi.referralApi({
      url: '/api/notifycation/read',
      params: { msgId },
    })
  },
}))

export default useNotificationStore

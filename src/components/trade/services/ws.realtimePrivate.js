import WSServer from '@/services/ws'

const realtimePrivate = new WSServer(`${import.meta.env.VITE_WSS_BASE_URL}/realtime_private`, true)
export default realtimePrivate

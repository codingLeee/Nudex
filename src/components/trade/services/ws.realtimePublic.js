import WSServer from '@/services/ws'

const realtimePublic = new WSServer(`${import.meta.env.VITE_WSS_BASE_URL}/realtime_public`, false)
export default realtimePublic

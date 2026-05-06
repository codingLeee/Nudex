import axios from 'axios'

const instance = axios.create({
  baseURL: import.meta.env.VITE_INDEXER_BASE_URL,
})

instance.interceptors.request.use(
  async function (config) {
    return config
  },
  function (error) {
    return Promise.reject(error)
  },
)

instance.interceptors.response.use(
  (response) => {
    if (response?.status === 200) {
      return response.data
    }
  },
  (error) => {
    return Promise.reject(error)
  },
)

export default instance

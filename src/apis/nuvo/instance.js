import axios from 'axios'

const instance = axios.create({
  baseURL: import.meta.env.VITE_NUVO_BASE_URL,
})

instance.interceptors.response.use(
  (response) => {
    if (response?.data?.code === 200) {
      return response.data.data || true
    }

    return Promise.reject({
      code: response.data.code,
      msg: response.data.msg?.replace(';', ''),
    })
  },
  (error) => {
    return error.response.data
  },
)

export default instance

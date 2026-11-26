import axios from 'axios'
import { useToastStore } from '../stores/toastStore'

const http = axios.create({
  baseURL: '/api',
  timeout: 10000
})

http.interceptors.response.use(
  response => {
    return response
  },

  error => {
    const toastStore = useToastStore()

    const status = error.response?.status

    let message = error.response?.data?.message

    if (typeof message !== 'string') {
      switch (status) {
        case 400:
          message = 'Некоректні дані'
          break

        case 404:
          message = 'Звук не знайдено'
          break

        case 409:
          message = 'Гаряча клавіша вже зайнята'
          break

        case 500:
          message = 'Помилка сервера'
          break

        default:
          message = 'Не вдалося виконати запит'
      }
    }

    toastStore.add(
      message,
      status === 409 ? 'warning' : 'error'
    )

    return Promise.reject(error)
  }
)

export default http
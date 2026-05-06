import useEventChannel from './useEventChannel'

export default function useToast() {
  const { emit } = useEventChannel()

  const success = (message, options = {}) => {
    emit('alert', { type: 'success', message, ...options })
  }

  const error = (message, options = {}) => {
    emit('alert', { type: 'error', message, ...options })
  }

  const warning = (message, options = {}) => {
    emit('alert', { type: 'warning', message, ...options })
  }

  return {
    success,
    error,
    warning,
  }
}

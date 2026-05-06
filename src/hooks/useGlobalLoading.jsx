import useGlobalLoadingStore from '@/models/useGlobalLoadingStore'

const useGlobalLoading = () => {
  const globalLoading = useGlobalLoadingStore((state) => state.globalLoading)
  const setGlobalLoading = useGlobalLoadingStore((state) => state.setGlobalLoading)

  return { globalLoading, setGlobalLoading }
}
export default useGlobalLoading

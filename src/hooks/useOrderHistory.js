import { useMemo } from 'react'
import { useQuery } from '@tanstack/react-query'

import usePairStore from '@/models/usePairStore'
import useIsLogin from '@/hooks/nudex/useIslogin'
import { formatOrder } from '@/utils/order'
import { fetchOrderList } from '@/apis'

export default function useOrderHistory({
  pageSize = 10,
  pageNum = 1,
  currentOnly = false,
  filter = {},
}) {
  const isLogin = useIsLogin()
  const pairId = usePairStore((state) => state.pairId)

  const { data: { list, totalCounts } = { list: [], totalCounts: 0, totalPages: 0 } } = useQuery({
    queryKey: ['orderList', filter, currentOnly, pageSize, pageNum, pairId],
    queryFn: () =>
      fetchOrderList({
        pairId: currentOnly ? pairId : filter.pairId === 'all' ? undefined : filter.pairId,
        orderStatus: filter.status === 'all' ? undefined : filter.status?.toUpperCase(),
        startTime: filter.startTime?.getTime(),
        endTime: filter.endTime?.getTime(),
        pageSize,
        pageNum,
      }),
    select: (data) => (isLogin ? data : { list: [], totalCounts: 0, totalPages: 0 }),
    staleTime: 1000 * 5, // 5 seconds
    enabled: !!isLogin,
  })

  const orderList = useMemo(() => {
    return list?.map(formatOrder).sort((a, b) => b.createTime - a.createTime)
  }, [list])

  return { orderList, total: totalCounts }
}

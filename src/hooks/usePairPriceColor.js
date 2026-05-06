import { useState, useEffect } from 'react'

import usePairStore from '@/models/usePairStore'

export default function usePairPriceColor() {
  const pairId = usePairStore((state) => state.pairId)
  const pairPrice = usePairStore((state) => state.pairPrice)
  const [oldPrice, setOldPrice] = useState(0)
  const [color, setColor] = useState('')

  useEffect(() => {
    setOldPrice(0)
    setColor('')
  }, [pairId])

  useEffect(() => {
    if (!oldPrice) {
      if (+pairPrice) {
        setOldPrice(pairPrice)
      }
      setColor('')
      return
    }

    if (pairPrice === oldPrice) return

    setColor(+pairPrice > +oldPrice ? 'com-color-long' : 'com-color-short')
    setOldPrice(pairPrice)
  }, [pairPrice, oldPrice])

  return color
}

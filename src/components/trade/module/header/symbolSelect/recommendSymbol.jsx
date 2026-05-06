import { useCallback, useReducer } from 'react'

import { useLanguage } from '@/language'
import { getSymbolShowName, sleep } from '@/components/trade/utils/funcs'
import Checkbox from '@/components/trade/components/checkbox'
import Button from '@/components/trade/components/button'

const initRecommendList = [
  { symbol: 'BTC-USDT', baseCoin: 'USDT', checked: true },
  { symbol: 'BTC-USDC', baseCoin: 'USDC', checked: true },
  { symbol: 'ETH-USDC', baseCoin: 'USDC', checked: true },
  { symbol: 'LTC-USDC', baseCoin: 'USDC', checked: true },
  { symbol: 'SOL-USDC', baseCoin: 'USDC', checked: true },
  { symbol: 'MATIC-USDC', baseCoin: 'USDC', checked: true },
]
function recommendReducer(state, idx) {
  state[idx].checked = !state[idx].checked
  return state
}
export default function RecommendSymbol({ privateInstance, getFavoriteList }) {
  const multiLanguage = useLanguage()
  const [recommendList, dispatch] = useReducer(recommendReducer, initRecommendList)
  const handleOnChange = useCallback(
    (idx) => {
      return () => {
        dispatch(idx)
      }
    },
    [dispatch],
  )
  const handleAddFavorite = useCallback(
    async (closeLoading) => {
      if (privateInstance) {
        const favoriteSymbols = []
        recommendList.forEach((item) => {
          if (item.checked) {
            favoriteSymbols.push(item.symbol)
          }
        })
        if (favoriteSymbols.length) {
          privateInstance.addFavorite(favoriteSymbols.join(',')).then(({ code }) => {
            if (!code) {
              getFavoriteList()
              sleep(300)
            }
            closeLoading()
          })
        } else {
          closeLoading()
        }
      }
    },
    [privateInstance, recommendList, getFavoriteList],
  )
  return (
    <div className="recommend-symbol-ctr">
      <div className="recommend-symbol-list">
        {recommendList.map((item, idx) => {
          return (
            <div
              className="recommend-item"
              key={item.symbol}
              onClick={() => {
                dispatch(idx)
              }}
            >
              <div className="recommend-label">
                <div className="label-title">{getSymbolShowName(item.symbol)}</div>
                <div className="label-desc">{multiLanguage(`${item.baseCoin}_tab`)}</div>
              </div>
              <Checkbox
                label=""
                type="pure"
                className="symbol-item-check"
                checked={item.checked}
                onChange={handleOnChange(idx)}
              />
            </div>
          )
        })}
      </div>
      <Button
        className="add-favorite-btn"
        type="operate"
        txt={multiLanguage('addFavorite_Btn')}
        needLoading={true}
        onClick={handleAddFavorite}
      />
    </div>
  )
}

import { useCallback, useEffect, useMemo, useState } from 'react'
import localforage from 'localforage'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'

import NavBar from '../../../components/navBar/navBar'

import './style.scss'
import NudexPair from '@/components/basc-components/NudexPair'
import { localstorageKeys } from '@/interfaces/localstorageKeys'
import Icon from '@/components/public/icon'
import Empty from '@/components/basc-components/Empty'
import TokenLogo from '@/components/public/tokenLogo'
import { nuvo } from '@/utils/nuvo'
import { getPair } from '@/utils/pair'
import usePairStore from '@/models/usePairStore'
import useRealtimePairList from '@/hooks/useRealtimePairList'

function SymbolSelect({ show, onHide }) {
  const navigate = useNavigate()
  const { t } = useTranslation()
  const [initSelector, setInitSelector] = useState(false)
  const [showSelector, setShowSelector] = useState(false)
  const [navIndex, setNavIndex] = useState(0)
  const navList = [t('public.all'), t('public.favorite')]
  const pairList = usePairStore((state) => state.pairList)
  const setPairId = usePairStore((state) => state.setPairId)
  const setOuterPrice = usePairStore((state) => state.setOuterPrice)
  const wsPairList = useRealtimePairList()
  const [search, setSearch] = useState('')
  const [favoriteList, setFavoriteList] = useState([])

  const pairListFilter = useMemo(() => {
    let list = pairList.filter((e) => {
      if (navIndex === 1 && !favoriteList.includes(e.pairId)) {
        return false
      }
      const { tokenA, tokenB } = getPair(e.pairId)
      return `${tokenA}/${tokenB}`.includes(search.toUpperCase())
    })
    list = list.map((x) => {
      const item = wsPairList.find((y) => y.pairId === x.pairId)
      return { ...x, ...item }
    })
    return list
  }, [pairList, wsPairList, search, favoriteList, navIndex])

  const toggleFavorite = (pairId) => {
    const newList = [...favoriteList]
    const i = newList.findIndex((e) => e === pairId)
    if (i >= 0) {
      newList.splice(i, 1)
    } else {
      newList.push(pairId)
    }
    localforage.setItem(localstorageKeys.UserFavorite, newList)
    setFavoriteList(newList)
  }
  const handleBodyClick = useCallback(() => {
    onHide()
  }, [onHide])

  const changePairId = (item) => {
    setPairId(item.pairId)
    setOuterPrice(0)
    onHide()
    navigate(`/trade/${item.pairInPath}`)
  }

  const searchInput = (event) => {
    setSearch(event.target.value)
  }

  const initFavorite = async () => {
    const list = await localforage.getItem(localstorageKeys.UserFavorite)
    if (list) {
      setFavoriteList(list)
    }
  }

  useEffect(() => {
    initFavorite()
  }, [])

  useEffect(() => {
    if (show) {
      setInitSelector(true)
      setShowSelector(true)
      document.body.addEventListener('click', handleBodyClick)
    } else {
      setTimeout(() => {
        setShowSelector(false)
      }, 200)
    }
    return () => {
      if (show) {
        document.body.removeEventListener('click', handleBodyClick)
      }
    }
  }, [show])

  return initSelector ? (
    <div
      className={`symbols-select-ctr${!show ? ' symbols-select-ctr-hide' : ''}${
        showSelector ? '' : ' symbols-select-ctr-freeze'
      }`}
      onClick={(ev) => {
        ev.stopPropagation()
      }}
    >
      <div className="w-full p-2 border-[1px] border-solid rounded-[8px] border-[#FFFFFF66] flex items-center">
        <img src="/img/market/search.svg" alt="" />
        <input
          onInput={searchInput}
          className="w-full ml-2 h-full border-0 bg-[transparent] focus:outline-0"
          placeholder={t('trade.searchNu')}
        />
      </div>
      <div className="flex justify-between align-center nav-bar-box">
        <NavBar
          list={navList}
          currentIdx={navIndex}
          onChange={setNavIndex}
          className="symbols-nav"
        />
      </div>
      <div className="symbol-list-ctr com-scroll-bar">
        <table className="table-auto w-full symbols-table ">
          <thead>
            <tr>
              <th>{t('table.tokenPair')}</th>
              <th>{t('table.price')}</th>
              <th>{t('table.24hChanges')}</th>
            </tr>
          </thead>
          {pairListFilter.length > 0 ? (
            <tbody>
              {pairListFilter.map((item, index) => (
                <tr
                  onClick={() => changePairId(item)}
                  key={item.pairId}
                  className={index % 2 === 0 ? 'row-bg' : ''}
                >
                  <td>
                    <div className="table-pair">
                      <Icon
                        name={favoriteList.includes(item.pairId) ? 'favorited' : 'favorite'}
                        width={16}
                        height={16}
                        onClick={(event) => {
                          event.stopPropagation()
                          toggleFavorite(item.pairId)
                        }}
                      />
                      <TokenLogo pairId={item.pairId} type="small" />
                      <NudexPair pairId={item.pairId} />
                    </div>
                  </td>
                  <td>
                    <div>{item.priceShow}</div>
                  </td>
                  <td>
                    <div className={`percent ${item['24hChange'] < 0 ? 'down' : 'rise'}`}>
                      {item['24hChange'] > 0 ? '+' : ''}
                      {isNaN(Number(item['24hChange']))
                        ? '-'
                        : nuvo.toFixed(nuvo.mul(item['24hChange'], 100), 2)}
                      %
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          ) : (
            <tbody>
              <tr>
                <td colSpan="6">
                  <Empty className="w-full" />
                </td>
              </tr>
            </tbody>
          )}
        </table>
      </div>
    </div>
  ) : (
    <></>
  )
}

export default SymbolSelect

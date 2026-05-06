import { useEffect, useMemo, useState } from 'react'
import localforage from 'localforage'
import { useTranslation } from 'react-i18next'
import { Stack, OutlinedInput, Tab } from '@mui/material'
import SearchIcon from '@mui/icons-material/Search'

import PairTable from './PairTable'

import { localstorageKeys } from '@/interfaces/localstorageKeys'
import { getPair } from '@/utils/pair'
import usePairStore from '@/models/usePairStore'
import useRealtimePairList from '@/hooks/useRealtimePairList'
import NudexTabs from '@/components/basc-components/NudexTabs'

export default function ListingPairs() {
  const { t } = useTranslation()
  const pairList = usePairStore((state) => state.pairList)
  const wsPairList = useRealtimePairList()
  const [navIndex, setNavIndex] = useState(0)

  const [favoriteList, setFavoriteList] = useState([])
  const [search, setSearch] = useState('')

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
      return {
        ...x,
        ...item,
      }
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

  const fetchFavorites = async () => {
    const list = await localforage.getItem('UserFavorite')
    if (list) {
      setFavoriteList(list)
    }
  }

  useEffect(() => {
    fetchFavorites()
  }, [])

  return (
    <>
      <Stack direction="row" justifyContent="space-between" alignItems="center">
        <NudexTabs value={navIndex} onChange={(_, value) => setNavIndex(value)}>
          <Tab value={0} label={t('public.all')} />
          <Tab value={1} label={t('public.favorite')} />
        </NudexTabs>
        <OutlinedInput
          placeholder={t('public.searchToken')}
          onChange={(event) => {
            setSearch(event.target.value)
          }}
          startAdornment={<SearchIcon />}
          inputProps={{
            style: {
              paddingLeft: '8px',
              fontSize: '14px',
            },
          }}
          sx={{ height: 38 }}
        />
      </Stack>
      <PairTable
        toggleFavorite={toggleFavorite}
        favoriteList={favoriteList}
        dataList={pairListFilter}
      />
    </>
  )
}

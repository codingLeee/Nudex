import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { Button, Stack } from '@mui/material'

import Table from '@/components/dashboard/components/table'
import NudexPair from '@/components/basc-components/NudexPair'
import Icon from '@/components/public/icon'
import TokenLogo from '@/components/public/tokenLogo'
import formatPrecisionUI from '@/utils/formatPrecisionUI'
import formatTokenPrice from '@/utils/tokenPrice'
import { nuvo } from '@/utils/nuvo'
import useEnvironmentDetection from '@/hooks/useEnvironmentDetection'

function ChangePercent({ item }) {
  return (
    <div className="item-change">
      <div className="flex align-center">
        <span className={item['24hChange'] < 0 ? 'com-color-short' : 'com-color-long'}>
          {isNaN(Number(item['24hChange']))
            ? '-'
            : nuvo.toFixed(nuvo.mul(item['24hChange'], 100), 2)}
          %{' '}
        </span>
        {!!item['24hChange'] && (
          <img src={item['24hChange'] < 0 ? '/img/market/down.svg' : '/img/market/up.svg'} alt="" />
        )}
      </div>
    </div>
  )
}

export default function PairTable({ dataList, favoriteList, toggleFavorite }) {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const { isMobile } = useEnvironmentDetection()

  const renderList = useMemo(() => {
    const list = [
      {
        name: t('table.tokenPair'),
        sort: true,
        key: 'pairId',
        render: (item) => (
          <td key={item.pairId}>
            <div
              className="table-pair flex items-center gap-2"
              onClick={() => navigate(`/trade/${item.pairInPath}`)}
            >
              <Icon
                name={favoriteList.includes(item.pairId) ? 'favorited' : 'favorite'}
                className={`cursor-pointer`}
                width={16}
                height={16}
                onClick={(e) => {
                  e.stopPropagation()
                  toggleFavorite(item.pairId)
                }}
              />
              <TokenLogo pairId={item.pairId} type="middle" />
              <NudexPair pairId={item.pairId} />
            </div>
          </td>
        ),
      },
      {
        name: isMobile ? `${t('table.price')}/${t('table.24hChanges')}` : t('table.price'),
        sort: true,
        key: 'price',
        align: isMobile ? 'right' : '',
        render: (item) => (
          <td key={`price-${item.pairId}`}>
            {isMobile ? (
              <Stack direction="column" alignItems="flex-end">
                {item.priceShow}
                <ChangePercent item={item} />
              </Stack>
            ) : (
              item.priceShow
            )}
          </td>
        ),
      },
      {
        name: t('table.24hChanges'),
        sort: true,
        key: '24hChange',
        show: !isMobile,
        render: (item) => (
          <td key={`24hChange-${item.pairId}`}>
            <ChangePercent item={item} />
          </td>
        ),
      },

      {
        name: t('market.totalVolume'),
        sort: true,
        key: 'totalVolume',
        show: !isMobile,
        render: (item) => (
          <td key={`totalVolume-${item.pairId}`}>${formatTokenPrice(item.totalVolume, 0, true)}</td>
        ),
      },
      {
        name: t('market.24hVolume'),
        sort: true,
        key: '24hVolume',
        show: !isMobile,
        render: (item) => (
          <td key={`24hVolume-${item.pairId}`}>${formatTokenPrice(item['24hVolume'], 0, true)}</td>
        ),
      },
      {
        name: t('table.24hTrades'),
        sort: true,
        key: '24hTrades',
        show: !isMobile,
        render: (item) => (
          <td key={`24hTrades-${item.pairId}`}>{formatPrecisionUI(item['24hTrades'], 0)}</td>
        ),
      },
      {
        name: '',
        sort: false,
        key: 'tradeButton',
        show: !isMobile,
        render: (item) => (
          <td
            key={`tradeButton-${item.pairId}`}
            style={{ textAlign: 'right', paddingRight: '16px' }}
          >
            <Button onClick={() => navigate(`/trade/${item.pairInPath}`)} variant="contained">
              {t('public.trade')}
            </Button>
          </td>
        ),
      },
    ]
    return list
  }, [t, favoriteList, toggleFavorite, navigate, isMobile])

  return (
    <div className="d-tableview">
      <Table dataList={dataList} isPadding={false} tableList={renderList} isClick={true} />
    </div>
  )
}

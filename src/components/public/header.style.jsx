export default () => ({
  userinfo: {
    height: '100%',
    justifyContent: 'flex-end',
    '& > div': {
      height: '100%',
      alignItems: 'center',
      display: 'flex',
      '& > a': {
        height: '100%',
        alignItems: 'center',
        display: 'flex',
        justifyContent: 'center',
      },
    },
    '& #connectWallet': {
      display: 'flex',
      alignItems: 'center',
      paddingRight: 15,
      minWidth: 140,
      '& svg': {
        width: 12,
        height: 12,
      },
    },
    '& .spactive': {
      background: '#2A2A30',
      '& svg': {
        fill: 'var(--trade-font-light)!important',
      },
    },
    '& span': {
      height: '100%',
      boxSizing: 'border-box',
      alignItems: 'center',
      justifyContent: 'center',
      display: 'flex',
      padding: 12,
      color: '#fff',
      fontSize: 14,
      lineHeight: '22px',
      fontWeight: 500,
      cursor: 'pointer',
      '&:hover': {
        // background: 'rgba(255, 196, 18, 0.1)',
        background: '#2A2A30',
        color: 'var(--trade-color-operate)',
        '& svg:not(.label-icon)': {
          fill: 'var(--trade-color-operate)',
          // filter: 'brightness(1)',
        },
      },
      '&:active': {
        background: 'var(--trade-font-black)',
        color: 'var(--trade-color-operate)',
        '& svg:not(.label-icon)': {
          fill: 'var(--trade-color-operate)!important',
        },
      },
      '& a': {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: '100%',
        height: '100%',
      },
      '& img': {
        width: 24,
        height: 24,
        margin: '0 4px 0 0',
        display: 'block',
      },
      '& svg:not(.label-icon)': {
        width: 24,
        height: 24,
        fill: '#fff',
        // filter: 'brightness(100)',
        transition: 'transform linear .2s',
      },
      '&.connect': {
        width: 'max-content!important',
        borderRadius: '8px',
        background:
          'var(--Branding-gradient, linear-gradient(90deg, #FFCE4B 0.01%, #F452D6 99.99%))',
        color: '#1B1502',
        // width: 130,
        marginRight: 16,
        fontWeight: '700',
        height: 40,
        fontSize: '16px',
        padding: '7px 16px',
      },
      '&.deposit': {
        width: 'max-content!important',
        borderRadius: '8px',
        background:
          'var(--Branding-gradient, linear-gradient(90deg, #FFCE4B 0.01%, #F452D6 99.99%))',
        color: '#1B1502',
        // width: 130,
        fontWeight: '700',
        height: 40,
        fontSize: '16px',
        padding: '7px 16px',
      },
      position: 'relative',
      '& .label-icon': {
        position: 'absolute',
        top: 0,
        right: 0,
      },
    },
  },

  menu: {
    display: 'flex',
    '& ul': {
      listStyle: 'none',
      display: 'flex',
      alignItems: 'center',
      gap: 24,
      marginLeft: 48,
    },
    '& .nav-active-li': {
      color: 'var(--trade-color-operate)',
      '& span': {
        color: 'var(--trade-color-operate)',
      },
    },
    '& li': {
      // margin: '0 40px 0 0',
      height: 48,
      position: 'relative',
      display: 'flex',
      flexDirection: 'row-reverse',
      alignItems: 'center',

      '&:hover': {
        color: 'var(--trade-color-operate)',
        // background: '#2A2A30',
        '& span': {
          color: 'var(--trade-color-operate)',
        },
      },
      '& .on': {
        color: 'var(--trade-color-operate)',
        borderBottom: '2px solid var(--trade-color-operate)',
      },
      '& .nav-tag': {
        // position: 'absolute',
        alignSelf: 'flex-start',
        background: '#4C4001',
        borderRadius: '6px 6px 6px 0px',
        fontWeight: 500,
        fontSize: '10px',
        lineHeight: '100%',
        color: '#FED702',
        padding: '2px 4px',
        transform: 'translate(-22%, 20%)',
      },
      '& span': {
        color: 'white',
        fontSize: 14,
        fontWeight: '500',
        lineHeight: 'normal',
      },
    },
  },
  nudexLogo: {
    width: '124px',
    //todo:mainnet
    // width: '104px',
    height: '40px',
  },
  nudexMetis: {
    userSelect: 'none',
    borderRadius: '4px',
    border: '1px solid rgba(255, 255, 255, 0.40)',
    margin: '0 20px',
    display: 'flex',
    height: '36px',
    padding: '6px 8px 6px 6px',
    justifyContent: 'center',
    alignItems: 'center',
    gap: '8px',
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
    lineHeight: '20px',

    '& img': {
      width: 24,
      height: 24,
    },
  },
  logo: {
    display: 'flex',
    height: 28,
    alignItems: 'flex-start',
    '& img': {
      width: 82,
      height: 40,
      margin: '0 4px 0 0',
    },
    '& span': {
      background: 'rgba(255, 255, 255, 0.2)',
      border: '1px solid rgba(255, 255, 255, 0.2)',
      borderRadius: '6px 6px 6px 0px',
      display: 'flex',
      alignItems: 'center',
      padding: '0 6px',
      height: 16 / 0.8,
      fontSize: 12,
      transform: 'scale(0.8,0.8)',
      color: '#FED702',
    },
  },
  menu_userinfo: {
    '& .spactive': {
      color: 'var(--trade-font-light)!important',
      background: 'var(--trade-font-black)!important',
      '& svg': {
        fill: 'var(--trade-font-light)!important',
      },
    },
    '& .menu_close': {
      '&:hover': {
        color: 'var(--trade-color-short)',
        '& svg': {
          fill: 'var(--trade-color-short)!important',
        },
      },
    },
    '& .MuiPaper-root': {
      maxHeight: 548,
      // width: 200,
      // background: "#232334",
      background: '#2A2A30',
      // padding: "12px 20px",
      color: '#fff',
      borderRadius: 0,
      fontSize: 14,
      fontWeight: 500,
      lineHeight: '22px',
      scrollbarWidth: 'none',
      '-ms-overflow-style': 'none',
      '&::-webkit-scrollbar': {
        display: 'none',
      },
      // borderBottom: '1px solid var(--trade-color-operate)',
      '& > .MuiMenu-list': {
        padding: 0,
      },
    },
    '& .MuiMenuItem-root': {
      padding: '9px 24px 9px 16px',
      '&.export-key': {
        // whiteSpace: 'pre-wrap',
        '& svg': {
          overflow: 'initial',
        },
      },
      '&.Mui-selected': {
        color: '#B613E7',
        background: '#333333',
        '& svg': {
          color: '#FED702',
          fill: '#FED702',
        },
      },
      '& img': {
        width: 20,
        height: 20,
        marginRight: 10,
      },
      '& svg': {
        margin: '0 4px 0 0',
        width: 24,
        height: 24,
        maxHeight: 20,
        // fill: 'var(--trade-font-grey)',
      },
      '& .about-icon': {
        fill: 'var(--trade-font-light)',
      },
      '&:hover': {
        color: '#B613E7',
        background: '#333333',
        '& svg': {
          color: '#FED702',
          fill: '#FED702',
        },
      },
    },
    '& hr': {
      border: 0,
      borderTop: '1px solid #2d2d3d',
      margin: '0 20px',
    },
    '& .menuItem': {
      '& .link': {
        color: '#fff',
        fontSize: 14,
        fontWeight: 500,
        '&.on': {
          color: '#B613E7',
        },
      },
      '&:hover': {
        '& .link': {
          color: '#B613E7',
        },
      },
      '& .nav-tag': {
        marginLeft: '6px',
        background: '#4C4001',
        borderRadius: '6px 6px 6px 0px',
        fontWeight: 500,
        fontSize: '10px',
        color: '#FED702',
        padding: '2px 4px',
        lineHeight: '100%',
      },
    },
  },
  menu_wallet: {
    '& .MuiPaper-root': {
      marginLeft: 16,
    },
    '& ul': {
      width: 'max-content',
      minWidth: 176,
    },
    '& li': {
      padding: '10px 18px!important',
      color: '#fff',
      '& svg': {
        fill: '#AEAEB0',
      },
    },
  },
  recover: {
    maxWidth: 176,
    fontFamily: 'IBM Plex Sans',
    fontWeight: 500,
    fontSize: '14px',
    lineHeight: '18px',
    color: '#fff',
    padding: '0px 4px',
  },
  rotateIcon: {
    transform: 'rotate(180deg)',
  },
  network: {
    // background: '#343434',
    // border: "1px solid rgba(255, 255, 255, 0.06)",
    // borderRadius: '6px',
    display: 'flex',
    alignItems: 'center',
    padding: '0 16px',
    height: 48,
    fontWeight: 500,
    fontSize: 14,
    lineHeight: '22px',
    color: '#fff',
    cursor: 'pointer',
    width: 'fit-content!important',
    '& > div': {
      height: '100%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    },
    '& .headIconDwon': {
      width: 12,
      height: 12,
      margin: '0px 0 0 4px',
      fill: 'rgba(255, 255, 255, 0.6)',
      transition: 'transform linear .2s',
    },
    '&:hover': {
      color: 'var(--trade-color-operate)',
      // background: '#2A2A30',
      '& .headIconDwon': {
        fill: 'var(--trade-color-operate)',
      },
    },
    '&:active': {
      color: 'var(--trade-color-operate)',
      // background: '#2A2A30',
      '& .headIconDwon': {
        fill: 'var(--trade-color-operate)',
      },
    },
  },
  env: {
    width: '94px!important',
  },
  notification: {
    '& .notice': {
      position: 'relative',
      '& .n-dot-out': {
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(2px, -10px)',
        width: 6,
        height: 6,
        borderRadius: '50%',
        // background: '#343434',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        '& .n-dot': {
          width: 6,
          height: 6,
          borderRadius: '50%',
          background: 'var(--trade-color-short-constant)',
        },
        // border: '1px solid #141414',
      },
      '& .notice-icon': {
        // marginTop: 6,
        width: 24,
        height: 24,
      },
    },
  },
  network_active: {
    color: 'var(--trade-color-operate)',
    // background: '#2A2A30',
    '& .headIconDwon': {
      fill: 'var(--trade-color-operate)',
    },
  },
  x_toast_button_default: {
    width: '94px',
    height: '24px',
    background: '#FFC412',
    borderRadius: '4px',
    color: '#121212',
    fontSize: '12px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    '&:hover': {
      background: 'linear-gradient(0deg, rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.3)), #FFC412',
      x_button_txt: {
        color: '#121212',
      },
    },
    '&:active': {
      background:
        'linear-gradient(0deg, rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0.2)), #FFC412',
    },
    '& .x-loading': {
      fill: '#121212',
      width: '14px',
      height: '14px',
    },
  },
  menu_nav: {
    '& .MuiPaper-root': {
      background: '#1F1F1FE5',
    },
  },
})

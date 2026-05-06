const theme = {
  palette: {
    mode: 'dark',
    primary: {
      main: '#B613E7',
      contrastText: '#000',
    },
    secondary: {
      main: '#909090',
    },
    warning: {
      main: '#FFCE4B',
    },
    error: {
      main: '#F1493F',
    },
    success: {
      main: '#00C493',
    },
    text: {
      primary: '#fff',
      secondary: '#909090',
      gray: '#262626',
      contrast: '#000',
      lightDark: '#0F0F0F',
      grayOne: '#404040',
    },
    background: {
      default: '#1f1f1f',
    },
  },
  breakpoints: {
    values: {
      xs: 0,
      sm: 600,
      md: 960,
      lg: 1200,
      xl: 1344,
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          borderRadius: '8px',
          '&.Mui-disabled': {
            color: '#656565',
          },
          variants: [
            {
              props: { variant: 'contained', color: 'secondary' },
              style: {
                color: '#fff',
                backgroundColor: '#222',
                '&:hover': {
                  backgroundColor: '#222',
                },
              },
            },
            {
              props: { variant: 'contained', color: 'light' },
              style: {
                color: '#000',
                backgroundColor: '#fff',
                '&:hover': {
                  backgroundColor: '#d0d0d0',
                },
              },
            },
            {
              props: { variant: 'outlined', color: 'secondary' },
              style: {
                color: '#fff',
                backgroundColor: 'transparent',
                border: '1px solid #404040',
                '&:hover': {
                  color: '#fff',
                  backgroundColor: 'transparent',
                  border: '1px solid #404040',
                },
              },
            },
            {
              props: { variant: 'contained-rounded' },
              style: {
                color: '#fff',
                background: 'linear-gradient(119.8deg, #B613E7 5.73%, #7600ED 81.79%)',
                borderRadius: '52px',
                '&:hover': {
                  background:
                    'linear-gradient(119.8deg, rgba(182, 19, 231, 0.9) 5.73%, rgba(118, 0, 237, 0.9) 81.79%)',
                },
                '&:disabled': {
                  background: '#404040',
                },
              },
            },
            {
              props: { variant: 'outlined-rounded' },
              style: {
                color: '#B613E7',
                backgroundColor: 'transparent',
                border: '1px solid rgba(182, 19, 231, 0.6)',
                borderRadius: '52px',
                '&:hover': {
                  backgroundColor: 'rgba(182, 19, 231, 0.2)',
                },
              },
            },
          ],
        },
        sizeHuge: {
          height: 52,
          fontSize: 18,
          fontWeight: 700,
        },
        sizeLarge: {
          height: 44,
          fontSize: 16,
          fontWeight: 700,
        },
        sizeMedium: {
          height: 36,
          fontSize: 14,
          fontWeight: 500,
        },
        sizeSmall: {
          height: 28,
          fontSize: 14,
          fontWeight: 500,
        },
        outlinedPrimary: {
          borderColor: 'rgba(182, 19, 231, 0.6)',
          '&:hover': {
            background: 'rgba(182, 19, 231, 0.2)',
          },
        },
        containedPrimary: {
          background: 'linear-gradient(119.8deg, #B613E7 5.73%, #7600ED 81.79%)',
          '&:hover': {
            background:
              'linear-gradient(119.8deg, rgba(182, 19, 231, 0.9) 5.73%, rgba(118, 0, 237, 0.9) 81.79%)',
          },
          '&:not(.MuiLoadingButton-loading):disabled': {
            color: '#656565',
            background: '#404040',
          },
          color: '#fff',
        },
      },
    },
    MuiLoadingButton: {
      styleOverrides: {
        root: {
          '&.MuiLoadingButton-loading.MuiButton-contained.MuiButton-colorPrimary': {
            color: '#fff',
            backgroundColor: 'linear-gradient(119.8deg, #B613E7 5.73%, #7600ED 81.79%)',
            '& .MuiLoadingButton-loadingIndicator.MuiLoadingButton-loadingIndicatorCenter': {
              color: '#fff',
              position: 'relative',
              left: 'auto',
            },
          },
        },
      },
    },
    MuiAvatar: {
      styleOverrides: {
        root: {
          backgroundColor: 'rgba(255,255,255,0.6)',
          color: '#fff',
          fontSize: '14px',
          '& .MuiAvatar-img': {
            backgroundColor: '#000',
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundColor: '#1f1f1f',
          backgroundImage: 'none',
        },
      },
    },
    MuiTypography: {
      styleOverrides: {
        body1: {
          fontSize: '14px',
          fontWeight: 500,
        },
        body2: {
          fontSize: '12px',
          fontWeight: 500,
        },
      },
    },
    MuiAlert: {
      styleOverrides: {
        root: {
          width: '370px',
          borderRadius: '10px',
          border: '1px solid #494949',
          backgroundColor: '#1f1f1f',
        },
      },
    },
    MuiAlertTitle: {
      styleOverrides: {
        root: {
          color: '#fff',
          fontSize: '16px',
          fontWeight: 700,
        },
      },
    },
    MuiTooltip: {
      styleOverrides: {
        popper: {
          zIndex: 10000,
        },
        tooltip: {
          borderRadius: 8,
          fontSize: '14px',
        },
        arrow: {
          color: '#1f1f1f',
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: '8px',
          whiteSpace: 'nowrap',
          height: '44px',
          '&.Mui-focused:not(.Mui-error)': {
            '& .MuiOutlinedInput-notchedOutline': {
              borderWidth: '1px',
              borderColor: '#fff',
            },
          },
          '&.Mui-disabled': {
            backgroundColor: '#1f1f1f',
            '& .MuiOutlinedInput-notchedOutline': {
              borderWidth: '1px',
              borderColor: '#1f1f1f',
            },
          },
        },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        root: {
          borderBottom: 'none',
        },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          background: '#141414',
          borderRadius: '16px',
        },
        backdrop: {
          backdropFilter: 'blur(10px)',
        },
      },
    },
  },
}

export default theme

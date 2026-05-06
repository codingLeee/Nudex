/**
 * example：
 *
 *<NudexStep activeStep={2}>
 *   <Step>
 *      <StepTitle>title</StepTitle>
 *      <StepContent>content</StepContent>
 *   </Step>
 *   <Step>
 *      <StepTitle>title</StepTitle>
 *      <StepContent>content</StepContent>
 *   </Step>
 *   <Step>
 *      <StepTitle>title</StepTitle>
 *      <StepContent>content</StepContent>
 *   </Step>
 *</NudexStep>
 */

import React, { useEffect, useState } from 'react'
import { Box, Typography, Stack } from '@mui/material'

import Icon from '@/components/public/icon'

const Step = ({ children, ...rest }) => {
  return (
    <Stack direction={'row'} spacing={2} {...rest}>
      {children}
    </Stack>
  )
}
const StepTitle = ({ children, ...rest }) => {
  return (
    <Typography lineHeight={'22px'} height={'22px'} {...rest}>
      {children}
    </Typography>
  )
}
const StepContent = ({ children, ...rest }) => {
  return <Box {...rest}>{children}</Box>
}
const NudexStep = (props) => {
  const { activeStep, children, showTick = false } = props
  const [currentStep, setCurrentStep] = useState(0)

  useEffect(() => {
    setCurrentStep(activeStep || 0)
  }, [activeStep])

  return (
    <Box>
      <Stack direction={'column'}>
        {React.Children.map(children, (child, index) =>
          React.isValidElement(child) ? (
            <Step key={index} {...child.props}>
              <Stack
                direction={'column'}
                alignItems={'center'}
                sx={{
                  flexShrink: 0,
                }}
              >
                <Stack
                  direction={'row'}
                  justifyContent={'center'}
                  alignItems={'center'}
                  sx={{
                    height: '22px',
                    width: '22px',
                    borderRadius: '50%',
                    flexShrink: 0,
                    background:
                      index + 1 > currentStep || (showTick && index + 1 !== currentStep)
                        ? '#656565'
                        : '#fff',
                  }}
                >
                  {showTick && index + 1 < currentStep ? (
                    <Icon name="Correct" width={14} height={14} color="#1F1F1F" />
                  ) : (
                    <Typography fontWeight={600} fontSize={16} color="#1F1F1F">
                      {index + 1}
                    </Typography>
                  )}
                </Stack>
                {index !== children.length - 1 && (
                  <Box
                    sx={{
                      width: '1px',
                      height: '100%',
                      background: '#404040',
                    }}
                  ></Box>
                )}
              </Stack>
              <Box
                sx={{
                  width: 'calc(100% - 32px)',
                  '&.MuiBox-root': {
                    marginBottom: '40px',
                  },
                }}
              >
                <Box
                  sx={{
                    color: `${index + 1 > currentStep || (showTick && index + 1 !== currentStep) ? '#656565' : '#fff'}`,
                  }}
                >
                  {child.props.children[0]}
                </Box>
                {(index + 1 == currentStep || (!showTick && index + 1 < currentStep)) && (
                  <StepContent>{child.props.children[1]}</StepContent>
                )}
              </Box>
            </Step>
          ) : null,
        )}
      </Stack>
    </Box>
  )
}

export { NudexStep, StepTitle, StepContent, Step }

import OtpInput from 'react-otp-input'

const VerificationInput = (props) => {
  const {
    value = '',
    onChange = () => {},
    numInputs = 6,
    renderSeparator = '',
    inputType = 'tel',
  } = props
  return (
    <div className="w-full">
      <OtpInput
        value={value}
        onChange={onChange}
        numInputs={numInputs}
        renderSeparator={renderSeparator}
        containerStyle="justify-between"
        inputType={inputType}
        inputStyle="!w-[48px] !h-[48px] border-none rounded-[8px] color-[#ffffff] text-[14px] outline-none"
        renderInput={(inputProps) => <input {...inputProps} />}
      />
    </div>
  )
}

export default VerificationInput

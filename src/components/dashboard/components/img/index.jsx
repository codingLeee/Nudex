export default function Img(props) {
  const { className, imgSrc = 'USDC', width, height } = props
  const urlRegExp = /(http:\/\/|https:\/\/)((\w|=|\?|\.|\/|&|-)+)/g
  const regExp = new RegExp(urlRegExp)
  const imageSrc = regExp.test(imgSrc)
    ? imgSrc
    : `https://l2dex-image-static.dev.apexplus.exchange/icon/${imgSrc}.svg`
  return (
    <>
      <img className={'w-8 h-8 mr-2' + ' ' + className} style={{ width, height }} src={imageSrc} />
    </>
  )
}

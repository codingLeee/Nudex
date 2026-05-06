// const message = `MetaMask Transfer Error: execution reverted: "Faucet: You need to wait 24 hours before claiming again" (action="estimateGas", data="0x08c379a0000000000000000000000000000000000000000000000000000000000000002000000000000000000000000000000000000000000000000000000000000000374661756365743a20596f75206e65656420746f207761697420323420686f757273206265666f726520636c61696d696e6720616761696e000000000000000000", reason="Faucet: You need to wait 24 hours before claiming again", transaction={ "data": "0x48c54b9d", "from": "0xc9Cee7853EE6Cdad37540F29657a02cf8Fa7eA4C", "to": "0x0B5e9CC29563081B181A2E835A8A9b3c9AaDa790" }, invocation=null, revert={ "args": [ "Faucet: You need to wait 24 hours before claiming again" ], "name": "Error", "signature": "Error(string)" }, code=CALL_EXCEPTION, version=6.13.2)"`;
export function extractErrorMessage(message) {
  // 使用正则表达式提取错误信息
  const regex = /reason="([^"]+)"/
  const match = message.match(regex)

  if (match && match[1]) {
    if (match[1] === 'rejected') {
      return 'User rejected action'
    } else if (match[1].includes('ask too frequent')) {
      return 'You need to wait 24 hours before claiming again'
    }
    return match[1] // 返回提取到的错误信息
  } else {
    return ''
  }
}

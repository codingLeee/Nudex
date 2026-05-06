# Button

## 选项

```typescript jsx
interface ButtonOptions {
  txt?: string
  needLoading?: boolean
  className?: string
  children?: JSX.Element | JSX.Element[]
  onClick: (closeLoading: () => void) => any
  disable?: boolean
  type?: 'long' | 'short' | 'normal' | 'line' | 'operate'
}
```

## 使用举例

- 需要回传参数有Loading

```tsx
const handleWithLoading = useCallback((closeLoading: () => void) => {
  closeLoading()
  // CODE
}, [])

;<Button
  type="line"
  txt={multiLanguage('btnCancel')}
  needLoading={true}
  className="action-btn"
  onClick={handleWithLoading}
/>
```

- 不需要回传参数无Loading

```tsx
const handleWithoutLoading = useCallback(() => {
  // CODE
}, [])

;<Button
  type="line"
  txt={multiLanguage('btnCancel')}
  className="action-btn"
  onClick={handleWithoutLoading}
/>
```

- 需要回传参数

```tsx
const handleCloseOrder = useCallback((id: string | number) => {
  return (closeLoading: () => void) => {
    closeLoading()
  }
}, [])

;<Button
  type="line"
  txt={multiLanguage('btnCancel')}
  needLoading={true}
  className="action-btn"
  onClick={handleCloseOrder(item.id)}
/>
```

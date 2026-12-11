import { useEffect } from 'react'

export default function Overlay({ open, onClose, children, align = 'center' }) {
  useEffect(() => {
    if (!open) return undefined
    const onKey = (event) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = previous
    }
  }, [open, onClose])

  if (!open) return null

  const position =
    align === 'end'
      ? 'items-end sm:items-center'
      : align === 'sheet'
        ? 'items-end'
        : 'items-center'

  return (
    <div
      className={`fixed inset-0 z-50 flex justify-center bg-[#14182B]/60 p-0 backdrop-blur-sm sm:p-space-md ${position}`}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      {children}
    </div>
  )
}

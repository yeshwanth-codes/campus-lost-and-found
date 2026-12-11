import { useState } from 'react'
import { ShieldUser, X } from 'lucide-react'
import Overlay from './Overlay'

const EMPTY = { answer: '', proof: '', honor: false }

export default function ClaimSheet({ item, onClose, onSubmit }) {
  const [form, setForm] = useState(EMPTY)
  const [error, setError] = useState('')

  if (!item) return null

  function handleSubmit(event) {
    event.preventDefault()
    if (!form.answer.trim() || !form.proof.trim() || !form.honor) {
      setError('Answer the verification question, add proof details, and accept the honor code.')
      return
    }
    setForm(EMPTY)
    setError('')
    onSubmit(item)
  }

  return (
    <Overlay align="sheet" open={Boolean(item)} onClose={onClose}>
      <div className="flex max-h-[92vh] w-full max-w-lg flex-col overflow-hidden rounded-t-3xl bg-surface-container-lowest shadow-2xl">
        <div className="flex w-full cursor-grab flex-col items-center bg-surface-container-low pt-3 pb-2">
          <div className="h-1.5 w-12 rounded-full bg-outline-variant" />
          <div className="flex w-full items-center justify-between px-space-md pt-2">
            <div className="flex items-center gap-2">
              <ShieldUser className="text-primary" size={22} />
              <span className="font-headline-sm text-headline-sm font-semibold text-on-surface">Claim Belonging</span>
            </div>
            <button
              aria-label="Close claim sheet"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-surface-container text-on-surface"
              type="button"
              onClick={onClose}
            >
              <X size={18} />
            </button>
          </div>
        </div>

        <form className="space-y-space-md overflow-y-auto p-space-md" onSubmit={handleSubmit}>
          <div className="flex items-center justify-between rounded-xl bg-surface-container p-space-sm">
            <div>
              <p className="font-label-sm text-label-sm font-semibold text-on-surface-variant">Claiming Item</p>
              <p className="font-title-md text-title-md font-semibold text-on-surface">
                {item.claimTitle || item.title}
              </p>
            </div>
            <span className="rounded bg-[#14182B] px-2 py-1 font-mono text-label-sm font-semibold text-white">
              REF #{item.ref.replace('LUM-', '')}
            </span>
          </div>

          <div className="space-y-1.5">
            <label className="block font-label-md text-label-md font-semibold text-on-surface" htmlFor="claim-answer">
              Finder&apos;s Verification Question:
            </label>
            <div className="rounded-xl bg-surface-container-low p-3 font-body-sm text-body-sm text-on-surface-variant italic">
              &quot;What specific initials or mark are inscribed on the underside or case?&quot;
            </div>
            <input
              className="w-full rounded-xl bg-surface-container-lowest px-3.5 py-2.5 font-body-md text-body-md text-on-surface shadow-xs focus:ring-2 focus:ring-primary-container focus:outline-none"
              id="claim-answer"
              placeholder="Type your verification answer here..."
              type="text"
              value={form.answer}
              onChange={(event) => setForm((current) => ({ ...current, answer: event.target.value }))}
            />
          </div>

          <div className="space-y-1.5">
            <label className="block font-label-md text-label-md font-semibold text-on-surface" htmlFor="claim-proof">
              Distinctive Features / Proof Details
            </label>
            <textarea
              className="w-full rounded-xl bg-surface-container-lowest px-3.5 py-2.5 font-body-md text-body-md text-on-surface shadow-xs focus:ring-2 focus:ring-primary-container focus:outline-none"
              id="claim-proof"
              placeholder="Describe serial number, scratches, stickers, wallpaper, or unique contents that prove ownership..."
              rows={3}
              value={form.proof}
              onChange={(event) => setForm((current) => ({ ...current, proof: event.target.value }))}
            />
          </div>

          <label className="flex cursor-pointer items-start gap-space-xs select-none">
            <input
              checked={form.honor}
              className="mt-1 h-4 w-4 rounded accent-[#14182B]"
              type="checkbox"
              onChange={(event) => setForm((current) => ({ ...current, honor: event.target.checked }))}
            />
            <span className="font-body-sm text-body-sm leading-snug text-on-surface-variant">
              I certify under the Campus Honor Code that this item belongs to me. Submitting false claims is subject to
              university conduct review.
            </span>
          </label>

          {error && <p className="font-label-sm text-label-sm font-semibold text-error">{error}</p>}

          <div className="pt-space-xs pb-safe">
            <button
              className="w-full rounded-xl bg-primary-container py-3 font-label-lg text-label-lg font-semibold text-[#14182B] shadow-sm transition-all hover:bg-primary hover:text-on-primary"
              type="submit"
            >
              Submit Claim to Campus Dispatch
            </button>
          </div>
        </form>
      </div>
    </Overlay>
  )
}

import { BadgeCheck, Clock, MapPin, ShieldCheck, X } from 'lucide-react'
import Overlay from './Overlay'

export default function ItemDetailsModal({ item, onClose, onClaim, onFound }) {
  if (!item) return null
  const found = item.type === 'found'

  return (
    <Overlay align="end" open={Boolean(item)} onClose={onClose}>
      <div className="flex max-h-[90vh] w-full max-w-lg flex-col overflow-hidden rounded-t-3xl bg-surface-container-lowest shadow-2xl sm:rounded-2xl">
        <div className="flex items-center justify-between bg-surface-container-low p-space-md pb-space-sm">
          <div className="flex items-center gap-space-xs">
            <span
              className={`rounded-full px-2.5 py-0.5 font-label-sm text-label-sm font-semibold uppercase ${
                found ? 'bg-[#DDF6F0] text-[#1FB59A]' : 'bg-[#FFE8E5] text-[#FF6B5E]'
              }`}
            >
              {found ? 'Found' : 'Lost'}
            </span>
            <span className="font-mono font-label-sm text-label-sm font-semibold text-on-surface-variant">
              REF: {item.ref}
            </span>
          </div>
          <button
            aria-label="Close dialog"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-surface-container text-on-surface transition-colors hover:bg-surface-container-high"
            type="button"
            onClick={onClose}
          >
            <X size={20} />
          </button>
        </div>

        <div className="space-y-space-md overflow-y-auto p-space-md">
          <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-surface-container shadow-xs">
            <img alt={item.alt} className="h-full w-full object-cover" src={item.image} />
          </div>
          <div>
            <h3 className="font-headline-sm text-headline-sm font-semibold text-on-surface">{item.title}</h3>
            <p className="mt-1 font-body-md text-body-md leading-relaxed text-on-surface-variant">{item.description}</p>
          </div>
          <div className="space-y-2 rounded-xl bg-surface-container-low p-space-sm">
            <div className="flex items-center justify-between font-body-sm text-body-sm text-on-surface">
              <span className="flex items-center gap-1 text-on-surface-variant">
                <MapPin size={16} /> Discovered at
              </span>
              <span className="text-end font-semibold">{item.detailLocation}</span>
            </div>
            <div className="flex items-center justify-between font-body-sm text-body-sm text-on-surface">
              <span className="flex items-center gap-1 text-on-surface-variant">
                <Clock size={16} /> Timestamp
              </span>
              <span className="font-semibold">{item.detailTime}</span>
            </div>
            <div className="flex items-center justify-between font-body-sm text-body-sm text-on-surface">
              <span className="flex items-center gap-1 text-on-surface-variant">
                <ShieldCheck className="text-tertiary" size={16} /> Status & Custody
              </span>
              <span className="font-semibold text-tertiary">Student Union Desk 104</span>
            </div>
          </div>
          <div className="flex items-center gap-space-sm rounded-xl bg-surface-container p-space-sm">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary-container text-xs font-bold text-[#14182B]">
              JD
            </div>
            <div className="min-w-0 flex-1">
              <p className="flex items-center gap-1 font-label-md text-label-md font-semibold text-on-surface">
                Verified Campus Reporter
                <BadgeCheck className="text-tertiary" size={16} />
              </p>
              <p className="truncate font-body-sm text-body-sm text-on-surface-variant">
                Undergraduate • Faculty of Science
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-space-sm bg-surface-container-low p-space-md">
          <button
            className="flex-1 rounded-xl bg-surface-container py-2.5 font-label-lg text-label-lg font-semibold text-on-surface transition-colors hover:bg-surface-container-high"
            type="button"
            onClick={onClose}
          >
            Back
          </button>
          <button
            className="flex-1 rounded-xl bg-primary-container py-2.5 font-label-lg text-label-lg font-semibold text-[#14182B] shadow-sm transition-all hover:bg-primary hover:text-on-primary"
            type="button"
            onClick={() => (found ? onClaim(item) : onFound())}
          >
            {found ? 'This is Mine • Claim' : 'I Found This Item'}
          </button>
        </div>
      </div>
    </Overlay>
  )
}

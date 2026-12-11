import { SlidersHorizontal, X } from 'lucide-react'
import { CATEGORY_CHIPS, LOCATION_CHIPS } from '../data/catalog'
import { cx } from '../lib/cx'
import Overlay from './Overlay'

export default function FilterSheet({ open, onClose, category, location, type, onChange, onReset }) {
  return (
    <Overlay align="sheet" open={open} onClose={onClose}>
      <div className="flex max-h-[88vh] w-full max-w-lg flex-col overflow-hidden rounded-t-3xl bg-surface-container-lowest shadow-2xl">
        <div className="flex items-center justify-between bg-surface-container-low px-space-md py-3">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="text-primary" size={18} />
            <h2 className="font-headline-sm text-headline-sm font-semibold text-on-surface">Filters</h2>
          </div>
          <button
            aria-label="Close filters"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-surface-container text-on-surface"
            type="button"
            onClick={onClose}
          >
            <X size={18} />
          </button>
        </div>
        <div className="space-y-space-md overflow-y-auto p-space-md">
          <div>
            <p className="mb-2 font-label-md text-label-md font-semibold text-on-surface">Status</p>
            <div className="grid grid-cols-3 gap-1 rounded-xl bg-surface-container p-1">
              {[
                ['all', 'All Items'],
                ['lost', 'Lost Only'],
                ['found', 'Found Only'],
              ].map(([value, label]) => (
                <button
                  key={value}
                  className={cx(
                    'rounded-lg py-2 font-label-md text-label-md font-medium',
                    type === value ? 'bg-[#14182B] text-white' : 'text-on-surface-variant',
                  )}
                  type="button"
                  onClick={() => onChange({ type: value })}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className="mb-2 font-label-md text-label-md font-semibold text-on-surface">Category</p>
            <div className="flex flex-wrap gap-space-xs">
              {CATEGORY_CHIPS.map((chip) => (
                <button
                  key={chip.id}
                  className={cx(
                    'rounded-full px-3 py-1.5 font-label-md text-label-md font-medium',
                    category === chip.id ? 'bg-[#14182B] text-white' : 'bg-surface-container text-on-surface',
                  )}
                  type="button"
                  onClick={() => onChange({ category: chip.id })}
                >
                  {chip.label}
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className="mb-2 font-label-md text-label-md font-semibold text-on-surface">Hub</p>
            <div className="flex flex-wrap gap-space-xs">
              {LOCATION_CHIPS.map((chip) => (
                <button
                  key={chip.id}
                  className={cx(
                    'rounded-lg px-2.5 py-1 font-label-sm text-label-sm font-semibold',
                    location === chip.id ? 'bg-[#14182B] text-white' : 'bg-surface-container text-on-surface',
                  )}
                  type="button"
                  onClick={() => onChange({ location: chip.id })}
                >
                  {chip.label}
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="flex gap-space-sm bg-surface-container-low p-space-md pb-safe">
          <button
            className="flex-1 rounded-xl bg-surface-container py-2.5 font-label-lg text-label-lg font-semibold text-on-surface"
            type="button"
            onClick={onReset}
          >
            Reset
          </button>
          <button
            className="flex-1 rounded-xl bg-primary-container py-2.5 font-label-lg text-label-lg font-semibold text-[#14182B]"
            type="button"
            onClick={onClose}
          >
            Show items
          </button>
        </div>
      </div>
    </Overlay>
  )
}

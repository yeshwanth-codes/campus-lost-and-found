import { useState } from 'react'
import { MapPin, Phone, ShieldCheck, X } from 'lucide-react'
import Overlay from './Overlay'

const INFO = {
  guidelines: {
    title: 'Safe Guidelines',
    body: 'Union Rm 104 is staffed 8 AM – 10 PM. Bring your student card if claiming in person. Submitting false claims is subject to university conduct review under the Campus Honor Code.',
  },
  faq: {
    title: 'Item Claim FAQ',
    body: 'Claims are reviewed at the Central Handover Hub, Student Union 104. Dispatch is available at (555) 019-2834, 24/7. Bring a physical student photo ID and your claim reference when you pick up.',
  },
  privacy: {
    title: 'Privacy Notice',
    body: 'Your student ID, room number, and phone are never displayed publicly. Finder verification answers stay with Campus Dispatch.',
  },
}

export default function SiteFooter({ notice }) {
  const [info, setInfo] = useState(null)
  const copy = info ? INFO[info] : null

  return (
    <footer className="mt-space-xl bg-surface-container-low px-gutter-mobile py-space-lg text-on-surface-variant md:px-gutter">
      <div className="mx-auto w-full max-w-[1200px] space-y-space-md">
        <div className="flex items-center gap-space-xs text-on-surface">
          <ShieldCheck className="text-primary" size={20} />
          <span className="font-label-lg text-label-lg font-semibold">Campus Safety & Handover</span>
        </div>
        <div className="space-y-space-xs font-body-sm text-body-sm text-on-surface-variant">
          <p className="flex items-center gap-space-xs">
            <Phone size={16} /> Dispatch: (555) 019-2834 • 24/7 Desk
          </p>
          <p className="flex items-center gap-space-xs">
            <MapPin size={16} /> Central Handover Hub: Student Union 104
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-x-space-md gap-y-space-xs pt-space-xs font-label-md text-label-md font-medium text-primary">
          <button className="hover:underline" type="button" onClick={() => setInfo('guidelines')}>
            Safe Guidelines
          </button>
          <button className="hover:underline" type="button" onClick={() => setInfo('faq')}>
            Item Claim FAQ
          </button>
          <button className="hover:underline" type="button" onClick={() => setInfo('privacy')}>
            Privacy Notice
          </button>
        </div>
        <p className="pt-space-xs font-label-sm text-label-sm font-semibold text-outline">{notice}</p>
      </div>

      <Overlay open={Boolean(copy)} onClose={() => setInfo(null)}>
        {copy && (
          <div className="m-gutter-mobile w-full max-w-sm rounded-2xl bg-surface-container-lowest p-space-lg text-start shadow-xl">
            <div className="mb-space-sm flex items-center justify-between">
              <h3 className="font-headline-sm text-headline-sm font-semibold text-on-surface">{copy.title}</h3>
              <button
                aria-label="Close"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-surface-container text-on-surface"
                type="button"
                onClick={() => setInfo(null)}
              >
                <X size={18} />
              </button>
            </div>
            <p className="font-body-md text-body-md text-on-surface-variant">{copy.body}</p>
          </div>
        )}
      </Overlay>
    </footer>
  )
}

import { Clock, MapPin } from 'lucide-react'

export default function ItemCard({ item, onDetails, onClaim }) {
  const found = item.type === 'found'

  return (
    <article className="flex flex-col overflow-hidden rounded-2xl bg-surface-container-lowest shadow-sm transition-all duration-200 hover:shadow-md">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface-container">
        <img
          alt={item.alt}
          className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
          src={item.image}
        />
        <div className="absolute top-3 left-3">
          <span
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-label-sm text-label-sm font-semibold tracking-wider uppercase shadow-xs ${
              found ? 'bg-[#DDF6F0] text-[#1FB59A]' : 'bg-[#FFE8E5] text-[#FF6B5E]'
            }`}
          >
            <span className={`h-1.5 w-1.5 rounded-full ${found ? 'bg-[#1FB59A]' : 'bg-[#FF6B5E]'}`} />
            {found ? 'Found' : 'Lost'}
          </span>
        </div>
        <div className="absolute top-3 right-3">
          <span className="rounded-md bg-[#14182B]/80 px-2 py-0.5 font-label-sm text-label-sm font-semibold text-white backdrop-blur-sm">
            {item.categoryLabel}
          </span>
        </div>
      </div>
      <div className="flex flex-1 flex-col justify-between p-space-md">
        <div>
          <h3 className="line-clamp-1 font-title-md text-title-md font-semibold text-on-surface">{item.title}</h3>
          <p className="mt-1 line-clamp-2 font-body-sm text-body-sm text-on-surface-variant">{item.cardDescription}</p>
        </div>
        <div className="mt-space-md flex flex-col gap-space-xs pt-space-xs">
          <div className="flex items-center justify-between font-label-sm text-label-sm font-semibold text-on-surface-variant">
            <span className="flex items-center gap-1">
              <MapPin className="text-primary" size={16} />
              {item.location}
            </span>
            <span className="flex items-center gap-1">
              <Clock size={16} />
              {item.time}
            </span>
          </div>
          <div className="mt-1 flex items-center gap-space-xs">
            <button
              className="flex-1 rounded-xl bg-surface-container py-2 text-center font-label-md text-label-md font-semibold text-on-surface transition-colors hover:bg-surface-container-high"
              type="button"
              onClick={() => onDetails(item)}
            >
              View Details
            </button>
            {found && (
              <button
                className="rounded-xl bg-primary-container px-3 py-2 font-label-md text-label-md font-semibold text-[#14182B] transition-all hover:bg-primary hover:text-on-primary"
                type="button"
                onClick={() => onClaim(item)}
              >
                Claim
              </button>
            )}
          </div>
        </div>
      </div>
    </article>
  )
}

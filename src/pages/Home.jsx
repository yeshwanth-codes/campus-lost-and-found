import { useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  ArrowRight,
  ChevronDown,
  Flame,
  Frown,
  HandHeart,
  MapPin,
  PlusCircle,
  Search,
  SearchX,
  SlidersHorizontal,
  X,
} from 'lucide-react'
import ClaimSheet from '../components/ClaimSheet'
import FilterSheet from '../components/FilterSheet'
import ItemCard from '../components/ItemCard'
import ItemDetailsModal from '../components/ItemDetailsModal'
import { useToast } from '../context/ToastContext'
import { CATEGORY_CHIPS, HERO_CATEGORIES, ITEMS, LOCATION_CHIPS } from '../data/catalog'
import { cx } from '../lib/cx'

export default function Home() {
  const navigate = useNavigate()
  const { pushToast } = useToast()
  const gridRef = useRef(null)
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('all')
  const [type, setType] = useState('all')
  const [location, setLocation] = useState('all')
  const [details, setDetails] = useState(null)
  const [claim, setClaim] = useState(null)
  const [filtersOpen, setFiltersOpen] = useState(false)

  const visible = useMemo(() => {
    const query = search.trim().toLowerCase()
    return ITEMS.filter((item) => {
      const haystack = `${item.title} ${item.cardDescription} ${item.description} ${item.location}`.toLowerCase()
      const matchesSearch = !query || haystack.includes(query)
      const matchesType = type === 'all' || item.type === type
      const matchesCategory = category === 'all' || item.category === category
      const matchesLocation = location === 'all' || item.locationKey.includes(location)
      return matchesSearch && matchesType && matchesCategory && matchesLocation
    })
  }, [search, type, category, location])

  const filtersActive = category !== 'all' || location !== 'all' || type !== 'all'

  function openClaim(item) {
    setDetails(null)
    setClaim(item)
  }

  return (
    <div className="relative flex w-full flex-col">
      <div className="relative w-full overflow-hidden px-gutter-mobile pt-space-md pb-space-lg md:px-gutter">
        <div className="pointer-events-none absolute -top-10 left-1/2 -z-10 h-80 w-80 -translate-x-1/2 rounded-full bg-primary-container/20 blur-3xl" />
        <div className="pointer-events-none absolute top-24 left-1/3 -z-10 h-48 w-48 rounded-full bg-tertiary-fixed/30 blur-2xl" />

        <div className="mx-auto mb-space-md max-w-lg text-center">
          <div className="mb-space-xs inline-flex items-center gap-space-xs rounded-full bg-surface-container px-2.5 py-1 shadow-sm">
            <Flame className="text-primary" fill="currentColor" size={16} />
            <span className="font-label-sm text-label-sm font-semibold tracking-wide text-on-surface">
              Campus Community
            </span>
          </div>
          <h1 className="font-headline-lg-mobile text-headline-lg-mobile leading-tight font-semibold tracking-tight text-on-surface md:font-headline-lg md:text-headline-lg">
            Lost something?
            <br />
            <span className="font-bold text-primary">Let&apos;s light the way back.</span>
          </h1>
          <p className="mx-auto mt-space-xs max-w-sm font-body-md text-body-md leading-relaxed text-on-surface-variant">
            Search campus items, report lost gear, or safely claim your belongings in minutes.
          </p>
        </div>

        <div className="relative mx-auto mb-space-md w-full max-w-xl">
          <div className="pointer-events-none absolute -inset-1 rounded-2xl bg-gradient-to-r from-primary-container/40 via-primary-fixed/50 to-primary-container/30 blur-md" />
          <div className="relative space-y-space-xs rounded-2xl bg-surface-container-lowest p-space-sm shadow-md">
            <div className="flex items-center gap-space-sm px-space-xs">
              <Search className="shrink-0 text-primary" size={22} />
              <input
                className="w-full bg-transparent font-body-md text-body-md text-on-surface placeholder:text-outline focus:outline-none"
                placeholder="Search keywords: 'calculator', 'keys', 'blue'..."
                type="text"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
              {search && (
                <button
                  aria-label="Clear search"
                  className="p-1 text-outline hover:text-on-surface"
                  type="button"
                  onClick={() => setSearch('')}
                >
                  <X size={18} />
                </button>
              )}
            </div>
            <div className="flex items-center gap-space-xs pt-space-xs">
              <div className="relative flex-1">
                <select
                  className="w-full appearance-none rounded-lg bg-surface-container-low py-2 pr-8 pl-3 font-label-md text-label-md font-medium text-on-surface focus:outline-none"
                  value={category}
                  onChange={(event) => setCategory(event.target.value)}
                >
                  {HERO_CATEGORIES.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  className="pointer-events-none absolute top-1/2 right-2.5 -translate-y-1/2 text-on-surface-variant"
                  size={18}
                />
              </div>
              <button
                className="flex items-center justify-center gap-1 rounded-lg bg-primary-container px-4 py-2 font-label-lg text-label-lg font-semibold text-[#14182B] shadow-sm transition-all duration-200 hover:bg-primary hover:text-on-primary active:scale-[0.98]"
                type="button"
                onClick={() => gridRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
              >
                <span>Find</span>
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </div>

        <div className="mx-auto mb-space-md grid max-w-xl grid-cols-2 gap-space-sm">
          <button
            className="group flex items-center justify-center gap-space-xs rounded-xl bg-[#FF6B5E] px-space-sm py-3 text-white shadow-sm transition-all duration-150 hover:bg-[#e8584c] active:scale-[0.98]"
            type="button"
            onClick={() => navigate('/report?type=lost')}
          >
            <Frown className="transition-transform group-hover:-translate-y-0.5" size={20} />
            <span className="text-center font-label-lg text-label-lg font-semibold tracking-wide">I Lost Something</span>
          </button>
          <button
            className="group flex items-center justify-center gap-space-xs rounded-xl bg-[#1FB59A] px-space-sm py-3 text-white shadow-sm transition-all duration-150 hover:bg-[#189b84] active:scale-[0.98]"
            type="button"
            onClick={() => navigate('/report?type=found')}
          >
            <HandHeart className="transition-transform group-hover:rotate-12" size={20} />
            <span className="text-center font-label-lg text-label-lg font-semibold tracking-wide">I Found Something</span>
          </button>
        </div>

        <div className="-mx-gutter-mobile overflow-x-auto px-gutter-mobile pb-1 no-scrollbar md:-mx-gutter md:px-gutter">
          <div className="flex min-w-max items-center gap-space-xs">
            {CATEGORY_CHIPS.map((chip) => {
              const active = category === chip.id
              return (
                <button
                  key={chip.id}
                  className={cx(
                    'rounded-full px-3 py-1.5 font-label-md text-label-md font-medium shadow-xs',
                    chip.id === 'all' && 'px-3.5',
                    active ? 'bg-[#14182B] text-white' : 'bg-surface-container-lowest text-on-surface hover:bg-surface-container',
                  )}
                  type="button"
                  onClick={() => setCategory(chip.id)}
                >
                  {chip.label}
                </button>
              )
            })}
          </div>
        </div>
      </div>

      <section className="mb-space-xl w-full px-gutter-mobile md:px-gutter" ref={gridRef}>
        <div className="mx-auto w-full max-w-[1200px]">
          <div className="mb-space-md flex flex-col gap-space-sm">
            <div className="flex items-center justify-between gap-space-sm">
              <div>
                <h2 className="font-headline-sm text-headline-sm font-semibold text-on-surface">Browse Campus Items</h2>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Showing <span className="font-semibold text-on-surface">{visible.length}</span> active reports
                </p>
              </div>
              <button
                className="flex items-center gap-1.5 rounded-xl bg-surface-container px-3 py-1.5 font-label-md text-label-md font-medium text-on-surface shadow-xs hover:bg-surface-container-high"
                type="button"
                onClick={() => setFiltersOpen(true)}
              >
                <SlidersHorizontal size={18} />
                <span>Filters</span>
                {filtersActive && <span className="h-2 w-2 rounded-full bg-primary" />}
              </button>
            </div>

            <div className="grid grid-cols-3 gap-1 rounded-xl bg-surface-container p-1">
              {[
                { id: 'all', label: 'All Items' },
                { id: 'lost', label: 'Lost Only', dot: 'bg-[#FF6B5E]' },
                { id: 'found', label: 'Found Only', dot: 'bg-[#1FB59A]' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  className={cx(
                    'flex items-center justify-center gap-1 rounded-lg py-2 text-center font-label-md text-label-md font-medium transition-all',
                    type === tab.id ? 'bg-[#14182B] text-white shadow-xs' : 'bg-transparent text-on-surface-variant hover:text-on-surface',
                  )}
                  type="button"
                  onClick={() => setType(tab.id)}
                >
                  {tab.dot && <span className={cx('h-2 w-2 rounded-full', tab.dot)} />}
                  <span>{tab.label}</span>
                </button>
              ))}
            </div>

            <div className="-mx-gutter-mobile flex items-center gap-space-xs overflow-x-auto px-gutter-mobile pb-1 no-scrollbar md:-mx-gutter md:px-gutter">
              <div className="flex shrink-0 items-center gap-1 font-label-sm text-label-sm font-semibold text-on-surface-variant">
                <MapPin size={16} />
                <span>Hubs:</span>
              </div>
              {LOCATION_CHIPS.map((chip) => {
                const active = location === chip.id
                return (
                  <button
                    key={chip.id}
                    className={cx(
                      'shrink-0 rounded-lg px-2.5 py-1 font-label-sm text-label-sm font-semibold',
                      active ? 'bg-[#14182B] text-white' : 'bg-surface-container text-on-surface hover:bg-surface-container-high',
                    )}
                    type="button"
                    onClick={() => setLocation(chip.id)}
                  >
                    {chip.label}
                  </button>
                )
              })}
            </div>
          </div>

          {visible.length > 0 ? (
            <div className="grid grid-cols-1 gap-space-md sm:grid-cols-2 xl:grid-cols-3">
              {visible.map((item) => (
                <ItemCard key={item.id} item={item} onClaim={openClaim} onDetails={setDetails} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center rounded-2xl bg-surface-container-low p-space-xl text-center">
              <div className="mb-space-sm flex h-16 w-16 items-center justify-center rounded-full bg-primary-container/30 text-primary">
                <SearchX size={32} />
              </div>
              <h3 className="font-headline-sm text-headline-sm font-semibold text-on-surface">No campus matches found</h3>
              <p className="mt-1 mb-space-md max-w-xs font-body-md text-body-md text-on-surface-variant">
                Try broadening keywords, changing location filters, or post a new lost item beacon.
              </p>
              <button
                className="inline-flex items-center gap-2 rounded-xl bg-[#FF6B5E] px-4 py-2.5 font-label-lg text-label-lg font-semibold text-white shadow-sm"
                type="button"
                onClick={() => navigate('/report?type=lost')}
              >
                <PlusCircle size={18} />
                Post a Lost Item Report
              </button>
            </div>
          )}
        </div>
      </section>

      <ItemDetailsModal
        item={details}
        onClaim={openClaim}
        onClose={() => setDetails(null)}
        onFound={() => navigate('/report?type=found')}
      />
      <ClaimSheet
        item={claim}
        onClose={() => setClaim(null)}
        onSubmit={(item) => {
          setClaim(null)
          pushToast(`Claim registered! Security dispatch ticket #${item.ref} created.`)
        }}
      />
      <FilterSheet
        category={category}
        location={location}
        open={filtersOpen}
        type={type}
        onChange={(patch) => {
          if (patch.category) setCategory(patch.category)
          if (patch.location) setLocation(patch.location)
          if (patch.type) setType(patch.type)
        }}
        onClose={() => setFiltersOpen(false)}
        onReset={() => {
          setCategory('all')
          setLocation('all')
          setType('all')
        }}
      />
    </div>
  )
}

import { useEffect, useMemo, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import {
  AlertCircle,
  Building2,
  CheckCircle2,
  ChevronDown,
  Clock,
  HandHeart,
  ImagePlus,
  Lightbulb,
  LockKeyhole,
  MapPin,
  Megaphone,
  NotebookPen,
  PenLine,
  QrCode,
  Shield,
  ShieldAlert,
  Trash2,
  User,
} from 'lucide-react'
import Overlay from '../components/Overlay'
import previewDefault from '../assets/items/preview-default.jpg'
import { CAMPUS_SPOTS, REPORT_CATEGORIES, REPORT_CATEGORY_LABELS } from '../data/catalog'
import { cx } from '../lib/cx'
import { supabase } from '../lib/supabase'

const MAX_PHOTO_BYTES = 10 * 1024 * 1024

const INITIAL = {
  name: '',
  category: 'Electronics',
  location: '',
  when: 'today',
  customDate: '',
  marks: '',
  custody: 'with_me',
  question: '',
  answer: '',
}

export default function ReportItem() {
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const [mode, setMode] = useState(params.get('type') === 'found' ? 'found' : 'lost')
  const [form, setForm] = useState(INITIAL)
  const [errors, setErrors] = useState({})
  const [photo, setPhoto] = useState(null)
  const [photoError, setPhotoError] = useState('')
  const [successId, setSuccessId] = useState('')
  const [submitError, setSubmitError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    const next = params.get('type')
    if (next === 'found' || next === 'lost') setMode(next)
  }, [params])

  const previewImage = photo?.url || previewDefault
  const previewTitle = form.name.trim() || (mode === 'lost' ? 'Black AirPods' : 'Matte Black AirPods Pro case')
  const previewLocation = form.location.trim() || 'Library 2F Quiet Hall'
  const previewTime = useMemo(() => {
    if (form.when === 'yesterday') return 'Yesterday'
    if (form.when === 'custom') {
      if (!form.customDate) return 'Custom Date'
      return new Date(form.customDate).toLocaleDateString([], { month: 'short', day: 'numeric' })
    }
    return form.name || form.location ? 'Today' : 'Just now'
  }, [form.when, form.customDate, form.name, form.location])

  function patch(partial) {
    setForm((current) => ({ ...current, ...partial }))
  }

  function onPhoto(event) {
    const file = event.target.files?.[0]
    if (!file) return
    if (!file.type.startsWith('image/')) {
      setPhotoError('Use a JPG or PNG photo.')
      event.target.value = ''
      return
    }
    if (file.size > MAX_PHOTO_BYTES) {
      setPhotoError('Photo must be 10MB or smaller.')
      event.target.value = ''
      return
    }
    setPhotoError('')
    setPhoto((current) => {
      if (current?.url) URL.revokeObjectURL(current.url)
      return { name: file.name, url: URL.createObjectURL(file), file }
    })
  }

  function removePhoto() {
    setPhoto((current) => {
      if (current?.url) URL.revokeObjectURL(current.url)
      return null
    })
    setPhotoError('')
  }

  function resetForm(nextMode = mode) {
    removePhoto()
    setForm(INITIAL)
    setErrors({})
    setSubmitError('')
    setMode(nextMode)
  }

  async function submit(event) {
    event.preventDefault()
    const nextErrors = {}
    if (!form.name.trim()) nextErrors.name = 'Please provide an item name.'
    if (!form.location.trim()) nextErrors.location = 'Please add a campus location.'
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) return

    setSubmitError('')
    setSubmitting(true)

    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      setSubmitError('Please log in before submitting a report.')
      setSubmitting(false)
      return
    }

    let imageUrl = null

    if (photo?.file) {
      const ext = photo.file.name.split('.').pop().toLowerCase()
      const path = `${user.id}/${Date.now()}.${ext}`

      const { error: uploadError } = await supabase.storage
        .from('item-images')
        .upload(path, photo.file, { contentType: photo.file.type })

      if (uploadError) {
        console.error('Photo upload error:', uploadError)
        setSubmitError(uploadError.message)
        setSubmitting(false)
        return
      }

      const { data: urlData } = supabase.storage.from('item-images').getPublicUrl(path)
      imageUrl = urlData.publicUrl
    }

    const ticket = `#LUM-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`

    const { error } = await supabase.from('items').insert({
      user_id: user.id,
  reference_code: ticket,
  item_name: form.name.trim(),
  report_type: mode,
  status: 'Open',
  location_text: form.location.trim(),
  distinguishing_marks: form.marks.trim() || null,
  item_image_url: imageUrl,
})
    setSubmitting(false)

    if (error) {
      console.error('Report save error:', error)
      setSubmitError(error.message)
      return
    }

    setSuccessId(ticket)
  }

  const lost = mode === 'lost'

  return (
    <div className="flex w-full flex-col pb-10">
      <div className="px-gutter-mobile pt-space-sm pb-space-xs md:px-gutter">
        <div className="mx-auto flex max-w-xl items-center justify-between rounded-full bg-surface-container-high p-1.5 shadow-inner">
          <button
            className={cx(
              'flex flex-1 items-center justify-center gap-space-xs rounded-full px-3 py-2.5 font-label-md text-label-md font-medium transition-all duration-200',
              lost ? 'bg-surface-container-lowest text-on-surface shadow-sm' : 'text-on-surface-variant hover:text-on-surface',
            )}
            type="button"
            onClick={() => setMode('lost')}
          >
            <span className="h-2.5 w-2.5 rounded-full bg-[#FF6B5E] shadow-[0_0_8px_#FF6B5E]" />
            <span>I Lost Something</span>
          </button>
          <button
            className={cx(
              'flex flex-1 items-center justify-center gap-space-xs rounded-full px-3 py-2.5 font-label-md text-label-md font-medium transition-all duration-200',
              !lost ? 'bg-surface-container-lowest text-on-surface shadow-sm' : 'text-on-surface-variant hover:text-on-surface',
            )}
            type="button"
            onClick={() => setMode('found')}
          >
            <span className="h-2.5 w-2.5 rounded-full bg-[#1FB59A]" />
            <span>I Found Something</span>
          </button>
        </div>
      </div>

      <div className="px-gutter-mobile pt-space-xs pb-space-sm md:px-gutter">
        <div
          className={cx(
            'mx-auto flex max-w-xl items-start gap-space-sm rounded-xl p-space-md transition-all duration-300',
            lost ? 'bg-gradient-to-r from-[#FFE8E5] to-surface-container-low' : 'bg-gradient-to-r from-[#DDF6F0] to-surface-container-low',
          )}
        >
          <div className="flex items-center justify-center rounded-lg bg-surface-container-lowest p-2 text-primary shadow-sm">
            {lost ? <QrCode className="text-[#FF6B5E]" size={20} /> : <HandHeart className="text-[#1FB59A]" size={20} />}
          </div>
          <div className="min-w-0 flex-1">
            <h2 className="font-headline-sm text-headline-sm leading-tight font-semibold text-on-surface">
              {lost ? 'Light the Search' : 'Found Something Safe'}
            </h2>
            <p className="pt-0.5 font-body-sm text-body-sm text-on-surface-variant">
              {lost
                ? 'Report your missing item to alert campus finders and cross-check real-time recoveries.'
                : 'Register an item you found so the rightful student owner can claim it safely.'}
            </p>
          </div>
        </div>
      </div>

      <form className="mx-auto w-full max-w-xl space-y-space-md px-gutter-mobile md:px-gutter" onSubmit={submit}>
        <div className="space-y-space-md rounded-xl bg-surface-container-lowest p-space-md shadow-sm">
          <div className="flex items-center justify-between border-b border-surface-container-high pb-1">
            <div className="flex items-center gap-space-xs">
              <NotebookPen className="text-primary" size={18} />
              <span className="font-label-lg text-label-lg font-semibold text-on-surface">Item Essentials</span>
            </div>
            <span className="rounded-full bg-[#FFE8E5] px-2 py-0.5 font-label-sm text-label-sm font-semibold text-[#FF6B5E]">
              Required
            </span>
          </div>

          <div className="space-y-1">
            <label className="flex items-center justify-between font-label-md text-label-md font-medium text-on-surface" htmlFor="item-name-input">
              <span>Item Name & Model</span>
              <span className="font-body-sm text-body-sm text-outline">Clear & brief</span>
            </label>
            <input
              className="w-full rounded-lg bg-surface-container-low px-space-md py-2.5 font-body-md text-body-md text-on-surface transition-all focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary-container focus:outline-none"
              id="item-name-input"
              maxLength={80}
              placeholder="e.g. Matte Black AirPods Pro (2nd Gen)"
              type="text"
              value={form.name}
              onChange={(event) => {
                patch({ name: event.target.value })
                setErrors((current) => ({ ...current, name: '' }))
              }}
            />
            {errors.name && (
              <p className="flex items-center gap-1 pt-0.5 font-label-sm text-label-sm font-semibold text-error">
                <AlertCircle size={14} /> {errors.name}
              </p>
            )}
          </div>

          <div className="space-y-1">
            <label className="font-label-md text-label-md font-medium text-on-surface" htmlFor="category-select">
              Category
            </label>
            <div className="relative">
              <select
                className="w-full cursor-pointer appearance-none rounded-lg bg-surface-container-low px-space-md py-2.5 pr-10 font-body-md text-body-md text-on-surface focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary-container focus:outline-none"
                id="category-select"
                value={form.category}
                onChange={(event) => patch({ category: event.target.value })}
              >
                {REPORT_CATEGORIES.map((value) => (
                  <option key={value} value={value}>
                    {REPORT_CATEGORY_LABELS[value]}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute top-2.5 right-3 text-on-surface-variant" size={20} />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="flex items-center justify-between font-label-md text-label-md font-medium text-on-surface" htmlFor="location-input">
              <span>{lost ? 'Last Seen Location' : 'Found Location'}</span>
              <span className="font-body-sm text-body-sm text-outline">{lost ? 'Campus spots' : 'Where picked up'}</span>
            </label>
            <div className="relative flex items-center">
              <MapPin className="absolute left-3 text-on-surface-variant" size={18} />
              <input
                className="w-full rounded-lg bg-surface-container-low py-2.5 pr-space-md pl-9 font-body-md text-body-md text-on-surface transition-all focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary-container focus:outline-none"
                id="location-input"
                placeholder="e.g. Science Library, 2nd Floor Silent Room"
                type="text"
                value={form.location}
                onChange={(event) => {
                  patch({ location: event.target.value })
                  setErrors((current) => ({ ...current, location: '' }))
                }}
              />
            </div>
            {errors.location && (
              <p className="flex items-center gap-1 font-label-sm text-label-sm font-semibold text-error">
                <AlertCircle size={14} /> {errors.location}
              </p>
            )}
            <div className="flex items-center gap-1.5 overflow-x-auto py-1 no-scrollbar">
              {CAMPUS_SPOTS.map((spot) => (
                <button
                  key={spot.label}
                  className="shrink-0 rounded-full bg-surface-container px-2.5 py-1 font-label-sm text-label-sm font-semibold text-on-surface-variant transition-colors hover:bg-surface-container-high"
                  type="button"
                  onClick={() => patch({ location: spot.value })}
                >
                  {spot.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <p className="font-label-md text-label-md font-medium text-on-surface">When did this happen?</p>
            <div className="grid grid-cols-3 gap-2">
              {[
                ['today', 'Today'],
                ['yesterday', 'Yesterday'],
                ['custom', 'Specific Date'],
              ].map(([value, label]) => (
                <button
                  key={value}
                  className={cx(
                    'rounded-lg px-1 py-2 text-center font-label-md text-label-md font-medium',
                    form.when === value
                      ? 'bg-surface-container-high text-on-surface shadow-xs'
                      : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container',
                  )}
                  type="button"
                  onClick={() => patch({ when: value })}
                >
                  {label}
                </button>
              ))}
            </div>
            {form.when === 'custom' && (
              <input
                className="mt-1.5 w-full rounded-lg bg-surface-container-low px-space-md py-2 font-body-md text-body-md text-on-surface focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary-container focus:outline-none"
                type="datetime-local"
                value={form.customDate}
                onChange={(event) => patch({ customDate: event.target.value })}
              />
            )}
          </div>
        </div>

        <div className="space-y-space-sm rounded-xl bg-surface-container-lowest p-space-md shadow-sm">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-space-xs">
              <ImagePlus className="text-primary" size={18} />
              <span className="font-label-lg text-label-lg font-semibold text-on-surface">Photo Reference</span>
            </div>
            <span className="font-label-sm text-label-sm font-semibold text-on-surface-variant">Image upload</span>
          </div>
          <div
            className="relative flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-outline-variant bg-surface-container-low p-4 text-center transition-all hover:bg-surface-container"
            role="button"
            tabIndex={0}
            onClick={() => document.getElementById('photo-file-input')?.click()}
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') document.getElementById('photo-file-input')?.click()
            }}
          >
            <input accept="image/*" className="hidden" id="photo-file-input" type="file" onChange={onPhoto} />
            {!photo ? (
              <div className="flex flex-col items-center gap-1.5 py-2">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-surface-container-lowest text-primary shadow-xs">
                  <ImagePlus size={24} />
                </div>
                <p className="font-label-md text-label-md font-medium text-on-surface">Tap to add photo or snap picture</p>
                <p className="font-body-sm text-body-sm text-outline">JPG, PNG up to 10MB • Clear natural lighting</p>
              </div>
            ) : (
              <div className="flex w-full items-center gap-space-sm">
                <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-surface-container-high shadow-xs">
                  <img alt="Item preview thumbnail" className="h-full w-full object-cover" src={photo.url} />
                </div>
                <div className="min-w-0 flex-1 text-start">
                  <p className="truncate font-label-md text-label-md font-medium text-on-surface">{photo.name}</p>
                  <p className="flex items-center gap-1 font-body-sm text-body-sm text-tertiary">
                    <CheckCircle2 size={14} /> Ready to upload
                  </p>
                </div>
                <button
                  aria-label="Remove photo"
                  className="rounded-full p-2 text-outline transition-colors hover:text-error"
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation()
                    removePhoto()
                  }}
                >
                  <Trash2 size={20} />
                </button>
              </div>
            )}
          </div>
          {photoError && (
            <p className="flex items-center gap-1 font-label-sm text-label-sm font-semibold text-error">
              <AlertCircle size={14} /> {photoError}
            </p>
          )}
        </div>

        <div className="space-y-space-sm rounded-xl bg-surface-container-lowest p-space-md shadow-sm">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-space-xs">
              <PenLine className="text-primary" size={18} />
              <span className="font-label-lg text-label-lg font-semibold text-on-surface">Distinguishing Marks</span>
            </div>
            <span className="font-label-sm text-label-sm font-semibold text-outline">{form.marks.length} / 400</span>
          </div>
          <textarea
            className="w-full resize-none rounded-lg bg-surface-container-low p-space-md font-body-md text-body-md text-on-surface focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary-container focus:outline-none"
            maxLength={400}
            placeholder="Mention scratches, unique stickers, keychains, engraving, color details, or case marks..."
            rows={3}
            value={form.marks}
            onChange={(event) => patch({ marks: event.target.value })}
          />
          <p className="flex items-center gap-1 font-body-sm text-body-sm text-outline">
            <Lightbulb className="text-primary" size={14} />
            <span>Tip: Specific marks help finders verify before dispatching.</span>
          </p>
        </div>

        {!lost && (
          <div className="space-y-space-md rounded-xl border-l-4 border-l-[#1FB59A] bg-surface-container-lowest p-space-md shadow-sm">
            <div className="flex items-center gap-space-xs">
              <LockKeyhole className="text-[#1FB59A]" size={20} />
              <div>
                <h3 className="font-label-lg text-label-lg font-semibold text-on-surface">Ownership Verification Shield</h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Protects valuable items from unauthorized claims.
                </p>
              </div>
            </div>
            <div className="space-y-1.5">
              <p className="font-label-md text-label-md font-medium text-on-surface">Current Item Custody</p>
              <div className="grid grid-cols-3 gap-2">
                {[
                  ['with_me', 'With Me', User],
                  ['security_desk', 'Security Hub', Shield],
                  ['dept_office', 'Dept. Desk', Building2],
                ].map(([value, label, Icon]) => (
                  <label
                    key={value}
                    className={cx(
                      'flex cursor-pointer flex-col items-center justify-center rounded-lg p-2 text-center transition-colors',
                      form.custody === value ? 'bg-[#DDF6F0] text-[#005143]' : 'bg-surface-container-low text-on-surface',
                    )}
                  >
                    <input
                      checked={form.custody === value}
                      className="sr-only"
                      name="custody"
                      type="radio"
                      value={value}
                      onChange={() => patch({ custody: value })}
                    />
                    <Icon className="mb-1" size={20} />
                    <span className="font-label-sm text-label-sm font-semibold">{label}</span>
                  </label>
                ))}
              </div>
            </div>
            <div className="space-y-1">
              <label className="font-label-md text-label-md font-medium text-on-surface" htmlFor="security-question">
                Secret Verification Question
              </label>
              <input
                className="w-full rounded-lg bg-surface-container-low px-space-md py-2.5 font-body-md text-body-md text-on-surface focus:bg-surface-container-lowest focus:ring-2 focus:ring-[#1FB59A] focus:outline-none"
                id="security-question"
                placeholder="e.g. What character is on the keychain ring?"
                type="text"
                value={form.question}
                onChange={(event) => patch({ question: event.target.value })}
              />
              <p className="font-body-sm text-body-sm text-outline">
                Never shown publicly. Claimants must answer this to verify ownership.
              </p>
            </div>
            <div className="space-y-1">
              <label className="font-label-md text-label-md font-medium text-on-surface" htmlFor="security-answer">
                Correct Answer (Admin & Safe Match Only)
              </label>
              <input
                className="w-full rounded-lg bg-surface-container-low px-space-md py-2.5 font-body-md text-body-md text-on-surface focus:bg-surface-container-lowest focus:ring-2 focus:ring-[#1FB59A] focus:outline-none"
                id="security-answer"
                placeholder="e.g. Totoro with a red leaf"
                type="text"
                value={form.answer}
                onChange={(event) => patch({ answer: event.target.value })}
              />
            </div>
          </div>
        )}

        <div className="space-y-2 pt-2">
          <div className="flex items-center justify-between px-1">
            <span className="font-label-md text-label-md font-medium tracking-wider text-on-surface-variant uppercase">
              Live Public Feed Preview
            </span>
            <span className="flex items-center gap-1 font-label-sm text-label-sm font-semibold text-tertiary">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-tertiary" />
              Syncing real-time
            </span>
          </div>
          <div className="space-y-space-sm rounded-2xl bg-surface-container-lowest p-space-md shadow-md">
            <div className="flex items-start justify-between gap-space-sm">
              <div className="min-w-0 flex-1 space-y-1">
                <div className="flex items-center gap-1.5">
                  <span
                    className={cx(
                      'rounded-full px-2.5 py-0.5 font-label-sm text-label-sm font-semibold tracking-wide uppercase',
                      lost ? 'bg-[#FFE8E5] text-[#FF6B5E]' : 'bg-[#DDF6F0] text-[#1FB59A]',
                    )}
                  >
                    {lost ? 'LOST' : 'FOUND'}
                  </span>
                  <span className="rounded-full bg-surface-container-high px-2 py-0.5 font-label-sm text-label-sm font-semibold text-on-surface-variant">
                    {form.category}
                  </span>
                </div>
                <h4 className="truncate font-title-md text-title-md font-semibold text-on-surface">{previewTitle}</h4>
              </div>
              <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-surface-container-high">
                <img alt="Card preview" className="h-full w-full object-cover" src={previewImage} />
              </div>
            </div>
            <div className="flex items-center gap-space-md border-t border-surface-container-high pt-1 font-body-sm text-body-sm text-on-surface-variant">
              <span className="flex min-w-0 items-center gap-1 truncate">
                <MapPin className="shrink-0 text-primary" size={16} />
                <span className="truncate">{previewLocation}</span>
              </span>
              <span className="flex shrink-0 items-center gap-1 text-outline">
                <Clock size={16} />
                <span>{previewTime}</span>
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-space-xs rounded-xl bg-surface-container-low p-3 text-on-surface-variant">
          <ShieldAlert className="shrink-0 text-primary" size={20} />
          <p className="font-body-sm text-body-sm">
            <strong className="text-on-surface">Campus Guarantee:</strong> Your student ID, room number, and phone are
            never displayed publicly.
          </p>
        </div>

        <div className="space-y-space-sm pt-space-xs">
          {submitError && (
            <p className="rounded-lg bg-error-container p-3 font-body-sm text-body-sm text-on-error-container">
              {submitError}
            </p>
          )}
          <button
            className="flex w-full cursor-pointer items-center justify-center gap-space-xs rounded-xl bg-[#FFB547] px-space-lg py-3.5 font-label-lg text-label-lg font-semibold text-[#14182B] shadow-[0_6px_20px_rgba(255,181,71,0.4)] transition-all hover:bg-[#E8960F] active:scale-[0.99] disabled:opacity-60"
            disabled={submitting}
            type="submit"
          >
            <Megaphone size={20} />
            <span>
              {submitting ? 'Submitting...' : lost ? 'Publish Lost Report' : 'Register Found Item'}
            </span>
          </button>
          <p className="text-center font-body-sm text-body-sm text-outline">
            Handled under Student Governance Lost & Found Honor Code
          </p>
        </div>
      </form>

      <Overlay open={Boolean(successId)} onClose={() => setSuccessId('')}>
        <div className="m-gutter-mobile w-full max-w-sm space-y-space-md rounded-2xl bg-surface-container-lowest p-space-lg text-center shadow-xl">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#DDF6F0] text-[#1FB59A] shadow-md">
            <CheckCircle2 size={36} />
          </div>
          <div className="space-y-1">
            <span className="rounded-full bg-[#DDF6F0] px-2.5 py-0.5 font-label-sm text-label-sm font-semibold tracking-wide text-[#1FB59A] uppercase">
              Report Logged
            </span>
            <h3 className="pt-1 font-headline-sm text-headline-sm font-semibold text-on-surface">Report Beacon Lit!</h3>
            <p className="font-mono font-label-md text-label-md font-semibold text-primary">{successId}</p>
            <p className="pt-1 font-body-md text-body-md text-on-surface-variant">
              Your report has been broadcasted across the campus safety nodes. We will notify you instantly when
              potential matches arrive.
            </p>
          </div>
          <div className="space-y-1 rounded-xl bg-surface-container-low p-space-sm text-start font-body-sm text-body-sm text-on-surface">
            <div className="flex items-center gap-1 font-label-md text-label-md font-medium text-primary">
              <MapPin size={16} /> Central Recovery Hub
            </div>
            <p className="text-on-surface-variant">
              Union Rm 104 is staffed 8 AM – 10 PM. Bring your student card if claiming in person.
            </p>
          </div>
          <div className="space-y-2 pt-1">
            <button
              className="w-full rounded-xl bg-[#14182B] py-3 font-label-lg text-label-lg font-semibold text-surface hover:bg-on-surface-variant"
              type="button"
              onClick={() => {
                setSuccessId('')
                resetForm('lost')
                navigate('/')
              }}
            >
              Done & Return to Home
            </button>
            <button
              className="w-full rounded-xl bg-transparent py-2.5 font-label-md text-label-md font-medium text-primary hover:bg-surface-container"
              type="button"
              onClick={() => {
                setSuccessId('')
                resetForm(mode)
              }}
            >
              Report Another Item
            </button>
          </div>
        </div>
      </Overlay>
    </div>
  )
}
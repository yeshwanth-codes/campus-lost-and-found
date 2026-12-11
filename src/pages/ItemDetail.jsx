import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Clock, MapPin, Tag } from 'lucide-react'
import { supabase } from '../lib/supabase'
import { cx } from '../lib/cx'
import previewDefault from '../assets/items/preview-default.jpg'

export default function ItemDetail() {
  const { id } = useParams()
  const [item, setItem] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function loadItem() {
      setLoading(true)
      setError('')

      const { data, error } = await supabase
        .from('items')
        .select(
          'id, reference_code, item_name, report_type, status, item_image_url, location_text, distinguishing_marks, created_at',
        )
        .eq('id', id)
        .maybeSingle()

      if (error) {
        console.error('Item load error:', error)
        setError(error.message)
      } else if (!data) {
        setError('This report was not found.')
      } else {
        setItem(data)
      }

      setLoading(false)
    }

    loadItem()
  }, [id])

  const isFound = item?.report_type === 'found'
  const statusText = item?.status || 'Open'
  const statusClass =
    statusText.toLowerCase() === 'returned'
      ? 'bg-tertiary-container text-on-tertiary-container'
      : 'bg-primary-container text-on-primary-fixed'

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-space-md px-gutter-mobile py-space-md md:px-gutter">
      <Link
        to="/dashboard"
        className="flex w-fit items-center gap-1 font-label-md text-label-md font-medium text-on-surface-variant hover:text-on-surface"
      >
        <ArrowLeft size={18} />
        Back to Dashboard
      </Link>

      {loading && (
        <p className="rounded-xl bg-surface-container-low p-space-md text-center text-on-surface-variant">
          Loading report...
        </p>
      )}

      {!loading && error && (
        <div className="rounded-xl bg-error-container p-space-md text-center text-on-error-container">
          <p className="font-semibold">Unable to load this report</p>
          <p className="mt-1 font-body-sm">{error}</p>
        </div>
      )}

      {!loading && item && (
        <article className="flex flex-col gap-space-md rounded-xl bg-surface-container-lowest p-space-md shadow-sm">
          <img
            alt={item.item_name}
            className="h-64 w-full rounded-lg object-cover"
            src={item.item_image_url || previewDefault}
          />

          <div className="flex items-center justify-between gap-2">
            <span
              className={cx(
                'rounded-full px-2.5 py-0.5 font-label-sm text-label-sm font-semibold',
                statusClass,
              )}
            >
              {statusText}
            </span>
            <span
              className={cx(
                'rounded-full px-2.5 py-0.5 font-label-sm text-label-sm font-semibold uppercase',
                isFound
                  ? 'bg-[#DDF6F0] text-[#1FB59A]'
                  : 'bg-[#FFE8E5] text-[#FF6B5E]',
              )}
            >
              {isFound ? 'Found' : 'Lost'}
            </span>
          </div>

          <h1 className="font-headline-sm text-headline-sm font-semibold text-on-surface">
            {item.item_name}
          </h1>

          <div className="flex flex-col gap-2 font-body-md text-body-md text-on-surface-variant">
            <p className="flex items-center gap-2">
              <MapPin size={18} className="text-primary" />
              {item.location_text || 'Campus location'}
            </p>
            <p className="flex items-center gap-2">
              <Clock size={18} />
              {new Date(item.created_at).toLocaleString()}
            </p>
            <p className="flex items-center gap-2">
              <Tag size={18} />
              Reference: {item.reference_code || item.id}
            </p>
          </div>
          {item.distinguishing_marks && (
  <div className="rounded-lg bg-surface-container-low p-space-md">
    <p className="font-label-md text-label-md font-semibold text-on-surface">Distinguishing Marks</p>
    <p className="mt-1 font-body-sm text-body-sm text-on-surface-variant whitespace-pre-line">
      {item.distinguishing_marks}
    </p>
  </div>
)}
        </article>
      )}
    </div>
  )
}
import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Bell,
  Clock,
  Eye,
  GraduationCap,
  Handshake,
  Lightbulb,
  MapPin,
  Package,
  Search,
  Shield,
  ShieldCheck,
  Users,
} from 'lucide-react'

import { supabase } from '../lib/supabase'
import { useToast } from '../context/ToastContext'
import { cx } from '../lib/cx'
import previewDefault from '../assets/items/preview-default.jpg'

const STUDENT_TABS = [
  { id: 'all', label: 'All My Reports' },
  { id: 'lost', label: 'My Lost Reports' },
  { id: 'found', label: 'My Found Reports' },
]

export default function Dashboard() {
  const { pushToast } = useToast()
  const navigate = useNavigate()

  const [studentReports, setStudentReports] = useState([])
  const [loadingReports, setLoadingReports] = useState(true)
  const [reportError, setReportError] = useState('')
  const [role, setRole] = useState('student')
  const [studentTab, setStudentTab] = useState('all')

  useEffect(() => {
    async function loadMyReports() {
      setLoadingReports(true)
      setReportError('')

      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser()

      if (authError || !user) {
        setReportError('Please log in to view your report history.')
        setLoadingReports(false)
        return
      }

      const { data, error } = await supabase
        .from('items')
        .select(
          'id, reference_code, item_name, report_type, status, item_image_url, location_text, created_at',
        )
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })

      if (error) {
        console.error('Report loading error:', error)
        setReportError(error.message)
        setLoadingReports(false)
        return
      }

      const formattedReports = (data || []).map((item) => {
        const kind = String(item.report_type || '').toLowerCase()
        const status = item.status || 'Open'

        return {
          id: item.id,
          ref: item.reference_code || item.id,
          title: item.item_name,
          kind,
          tab: kind,
          status,
          statusClass:
            status.toLowerCase() === 'returned'
              ? 'bg-tertiary-container text-on-tertiary-container'
              : 'bg-primary-container text-on-primary-fixed',
          image: item.item_image_url || previewDefault,
          alt: item.item_name,
          location: item.location_text || 'Campus location',
          time: new Date(item.created_at).toLocaleDateString(),
        }
      })

      setStudentReports(formattedReports)
      setLoadingReports(false)
    }

    loadMyReports()
  }, [])

  const studentItems = useMemo(
    () =>
      studentReports.filter(
        (item) => studentTab === 'all' || item.tab === studentTab,
      ),
    [studentReports, studentTab],
  )

  const activeReports = studentReports.filter(
    (item) =>
      !['returned', 'closed', 'archived'].includes(
        item.status.toLowerCase(),
      ),
  ).length

  const lostReports = studentReports.filter(
    (item) => item.kind === 'lost',
  ).length

  const foundReports = studentReports.filter(
    (item) => item.kind === 'found',
  ).length

  const returnedReports = studentReports.filter(
    (item) => item.status.toLowerCase() === 'returned',
  ).length

  function switchRole(next) {
    setRole(next)
    pushToast(
      next === 'admin'
        ? 'Admin preview opened.'
        : 'Student dashboard opened.',
    )
  }

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col space-y-space-lg px-gutter-mobile md:px-gutter">

      {/* Preview persona switch */}
      <div className="flex w-full flex-wrap items-center justify-between gap-2 rounded-full bg-surface-container-high p-1 shadow-sm">
        <div className="flex items-center gap-space-xs pl-3">
          <Users className="text-on-surface-variant" size={18} />
          <span className="font-label-sm text-label-sm font-semibold tracking-wider text-on-surface-variant uppercase">
            Preview Persona:
          </span>
        </div>

        <div className="flex items-center gap-1">
          <button
            className={cx(
              'flex items-center gap-1.5 rounded-full px-3 py-1.5 font-label-md text-label-md font-medium transition-all',
              role === 'student'
                ? 'bg-secondary text-on-secondary shadow-sm'
                : 'text-on-surface-variant hover:text-on-surface',
            )}
            type="button"
            onClick={() => switchRole('student')}
          >
            <GraduationCap size={16} />
            Student
          </button>

          <button
            className={cx(
              'flex items-center gap-1.5 rounded-full px-3 py-1.5 font-label-md text-label-md font-medium transition-all',
              role === 'admin'
                ? 'bg-secondary text-on-secondary shadow-sm'
                : 'text-on-surface-variant hover:text-on-surface',
            )}
            type="button"
            onClick={() => switchRole('admin')}
          >
            <Shield size={16} />
            Campus Admin
          </button>
        </div>
      </div>

      {role === 'student' ? (
        <div className="flex flex-col space-y-space-lg">

          {/* Student header */}
          <div className="relative overflow-hidden rounded-xl bg-surface-container-lowest p-space-md shadow-sm">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-space-md">
                <span className="mt-1 h-3.5 w-3.5 shrink-0 rounded-full bg-tertiary" />

                <div className="flex flex-col">
                  <span className="font-label-sm text-label-sm font-semibold tracking-wider text-primary uppercase">
                    Student Portal
                  </span>
                  <h1 className="font-headline-sm text-headline-sm leading-tight font-semibold text-on-surface">
                    My Dashboard
                  </h1>
                  <span className="font-body-sm text-body-sm text-on-surface-variant">
                    Your personal report history
                  </span>
                </div>
              </div>

              <button
                aria-label="Notifications"
                className="relative rounded-full bg-surface-container-low p-2 text-on-surface-variant"
                type="button"
                onClick={() => pushToast('Notifications will be connected soon.')}
              >
                <Bell size={22} />
              </button>
            </div>
          </div>

          {/* Report statistics */}
          <div className="grid grid-cols-2 gap-space-sm lg:grid-cols-4">
            <Metric
              icon={<Search size={16} />}
              iconClass="bg-error-container text-error"
              badge="Lost"
              badgeClass="bg-error-container text-error"
              label="Active Reports"
              value={activeReports}
            />

            <Metric
              icon={<Package size={16} />}
              iconClass="bg-tertiary-container text-on-tertiary-container"
              badge="Lost"
              badgeClass="bg-error-container text-error"
              label="Lost Reports"
              value={lostReports}
            />

            <Metric
              icon={<Lightbulb size={16} />}
              iconClass="bg-primary-container text-on-primary-fixed"
              badge="Found"
              badgeClass="bg-primary-fixed text-on-primary-container"
              label="Found Reports"
              value={foundReports}
            />

            <Metric
              icon={<Handshake size={16} />}
              iconClass="bg-secondary-container text-on-secondary-container"
              badge="Returned"
              badgeClass="bg-secondary-container text-on-secondary-container"
              label="Items Returned"
              value={returnedReports}
            />
          </div>

          {/* Report filters */}
          <div className="flex items-center gap-space-xs overflow-x-auto pb-1 no-scrollbar">
            {STUDENT_TABS.map((tab) => (
              <button
                key={tab.id}
                className={cx(
                  'rounded-full px-3.5 py-1.5 font-label-md text-label-md font-medium whitespace-nowrap transition-all',
                  studentTab === tab.id
                    ? 'bg-secondary text-on-secondary shadow-sm'
                    : 'bg-surface-container text-on-surface-variant hover:text-on-surface',
                )}
                type="button"
                onClick={() => setStudentTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Report history */}
          <div className="flex flex-col space-y-space-md">

            {loadingReports && (
              <p className="rounded-xl bg-surface-container-low p-space-md text-center font-body-md text-body-md text-on-surface-variant">
                Loading your reports...
              </p>
            )}

            {!loadingReports && reportError && (
              <div className="rounded-xl bg-error-container p-space-md text-center text-on-error-container">
                <p className="font-body-md text-body-md font-semibold">
                  Unable to load your reports
                </p>
                <p className="mt-1 font-body-sm text-body-sm">
                  {reportError}
                </p>
              </div>
            )}

            {!loadingReports &&
              !reportError &&
              studentItems.map((item) => (
                <article
                  key={item.id}
                  className="flex flex-col space-y-space-sm rounded-xl bg-surface-container-lowest p-space-md shadow-sm"
                >
                  <div className="flex gap-space-sm">
                    <img
                      alt={item.alt}
                      className="h-20 w-20 shrink-0 rounded-lg object-cover"
                      src={item.image}
                    />

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={cx(
                            'rounded-full px-2 py-0.5 font-label-sm text-label-sm font-semibold',
                            item.statusClass,
                          )}
                        >
                          {item.status}
                        </span>

                        <span className="flex items-center gap-0.5 font-body-sm text-body-sm text-on-surface-variant">
                          <Clock size={14} />
                          {item.time}
                        </span>
                      </div>

                      <h2 className="mt-1 truncate font-title-md text-title-md font-semibold text-on-surface">
                        {item.title}
                      </h2>

                      <p className="mt-0.5 flex items-center gap-1 truncate font-body-sm text-body-sm text-on-surface-variant">
                        <MapPin
                          className={
                            item.kind === 'found'
                              ? 'text-tertiary'
                              : 'text-primary'
                          }
                          size={14}
                        />
                        {item.location}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between rounded-lg bg-surface-container-low p-space-sm">
                    <span className="font-label-sm text-label-sm font-semibold text-on-surface-variant">
                      Reference: {item.ref}
                    </span>

                    <span className="font-label-sm text-label-sm font-semibold text-on-surface-variant">
                      {item.kind === 'found' ? 'Found Item' : 'Lost Item'}
                    </span>
                  </div>

                  <div className="flex items-center gap-space-xs pt-1">
                    <button
                      className="flex flex-1 items-center justify-center gap-1 rounded-lg bg-surface-container-high py-2 font-label-md text-label-md font-medium text-on-surface hover:bg-surface-container-highest"
                      type="button"
                      onClick={() => navigate(`/item/${item.id}`)}
                    >
                      <Eye size={16} />
                      View Report
                    </button>
                  </div>
                </article>
              ))}

            {!loadingReports &&
              !reportError &&
              studentItems.length === 0 && (
                <div className="rounded-xl bg-surface-container-low p-space-lg text-center">
                  <Package
                    className="mx-auto mb-2 text-on-surface-variant"
                    size={30}
                  />
                  <p className="font-title-md text-title-md font-semibold text-on-surface">
                    No reports yet
                  </p>
                  <p className="mt-1 font-body-sm text-body-sm text-on-surface-variant">
                    Your lost and found reports will appear here after you submit them.
                  </p>
                </div>
              )}
          </div>
        </div>
      ) : (
        <div className="flex flex-col space-y-space-lg">
          <div className="rounded-xl bg-secondary p-space-md text-on-secondary shadow-md">
            <span className="font-label-sm font-semibold text-secondary-fixed">
              ADMIN PREVIEW
            </span>
            <h1 className="mt-1 font-headline-sm font-semibold">
              Campus Admin Dashboard
            </h1>
            <p className="mt-1 font-body-sm text-secondary-fixed">
              This is currently a preview. Live admin permissions and claim reviews have not been connected yet.
            </p>
          </div>

          <div className="rounded-xl bg-surface-container-lowest p-space-md shadow-sm">
            <div className="flex items-center gap-2">
              <ShieldCheck size={22} className="text-primary" />
              <h2 className="font-title-md font-semibold text-on-surface">
                Admin functions
              </h2>
            </div>
            <p className="mt-2 font-body-sm text-on-surface-variant">
              The real admin dashboard will load campus reports and claims after admin authentication and review permissions are connected.
            </p>
          </div>
        </div>
      )}
    </div>
  )
}

function Metric({ icon, iconClass, badge, badgeClass, value, label }) {
  return (
    <div className="flex flex-col justify-between rounded-xl bg-surface-container-lowest p-space-md shadow-sm">
      <div className="flex items-center justify-between">
        <span
          className={cx(
            'flex h-7 w-7 items-center justify-center rounded-full',
            iconClass,
          )}
        >
          {icon}
        </span>

        <span
          className={cx(
            'rounded-full px-2 py-0.5 font-label-sm text-label-sm font-semibold uppercase',
            badgeClass,
          )}
        >
          {badge}
        </span>
      </div>

      <div className="mt-space-sm">
        <p className="font-headline-md text-headline-md font-semibold text-on-surface">
          {value}
        </p>
        <p className="font-body-sm text-body-sm text-on-surface-variant">
          {label}
        </p>
      </div>
    </div>
  )
}
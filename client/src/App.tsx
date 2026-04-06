import { Route, Switch } from 'wouter'

// Public pages
import { HomePage } from '@/pages/public/HomePage'
import { NewslettersPage } from '@/pages/public/NewslettersPage'
import { BusinessLandingPage } from '@/pages/public/BusinessLandingPage'
import { BusinessRegisterPage } from '@/pages/public/BusinessRegisterPage'
import { BusinessAdvertisePage } from '@/pages/public/BusinessAdvertisePage'
import { LoginPage } from '@/pages/public/LoginPage'
import { RegisterPage } from '@/pages/public/RegisterPage'
import { ForgotPasswordPage } from '@/pages/public/ForgotPasswordPage'
import { SetPasswordPage } from '@/pages/public/SetPasswordPage'

// Dashboard pages
import { DashboardHomePage } from '@/pages/dashboard/DashboardHomePage'
import { NewBusinessPage } from '@/pages/dashboard/NewBusinessPage'
import { BusinessDetailPage } from '@/pages/dashboard/BusinessDetailPage'
import { DashboardSubmitEventPage } from '@/pages/dashboard/DashboardSubmitEventPage'
import { SubmitSpotlightPage } from '@/pages/dashboard/SubmitSpotlightPage'
import { SubmissionsPage } from '@/pages/dashboard/SubmissionsPage'

// Staff pages
import { StaffHomePage } from '@/pages/staff/StaffHomePage'
import { QueuePage } from '@/pages/staff/QueuePage'
import { MetricsPage } from '@/pages/staff/MetricsPage'
import { CrmPage } from '@/pages/staff/CrmPage'

// Admin pages
import { AdminHomePage } from '@/pages/admin/AdminHomePage'
import { NewPublicationPage } from '@/pages/admin/NewPublicationPage'
import { PublicationDetailPage } from '@/pages/admin/PublicationDetailPage'

// Account pages
import { SettingsPage } from '@/pages/account/SettingsPage'

// Town pages — MUST be last (wildcard params)
import { TownHubPage } from '@/pages/town/TownHubPage'
import { EventsPage } from '@/pages/town/EventsPage'
import { SpotlightsPage } from '@/pages/town/SpotlightsPage'
import { TownSubmitEventPage } from '@/pages/town/TownSubmitEventPage'

function NotFoundPage() {
  return (
    <div className="flex min-h-screen items-center justify-center flex-col gap-4 text-center px-4">
      <h1 className="font-serif text-5xl font-bold text-[var(--brand-navy)]">404</h1>
      <p className="text-gray-500">Page not found.</p>
      <a href="/" className="text-[var(--brand-blue)] hover:underline text-sm">← Back home</a>
    </div>
  )
}

export default function App() {
  return (
    <Switch>
      {/* ── Public ─────────────────────────────────────────── */}
      <Route path="/" component={HomePage} />
      <Route path="/newsletters" component={NewslettersPage} />

      {/* Business — specific before /:state/:town wildcard */}
      <Route path="/business/register" component={BusinessRegisterPage} />
      <Route path="/business/advertise" component={BusinessAdvertisePage} />
      <Route path="/business" component={BusinessLandingPage} />

      <Route path="/login" component={LoginPage} />
      <Route path="/register" component={RegisterPage} />
      <Route path="/forgot-password" component={ForgotPasswordPage} />
      <Route path="/set-password" component={SetPasswordPage} />

      {/* ── Dashboard ──────────────────────────────────────── */}
      <Route path="/dashboard/business/new" component={NewBusinessPage} />
      <Route path="/dashboard/business/:id" component={BusinessDetailPage} />
      <Route path="/dashboard/submit-event" component={DashboardSubmitEventPage} />
      <Route path="/dashboard/submit-spotlight" component={SubmitSpotlightPage} />
      <Route path="/dashboard/submissions" component={SubmissionsPage} />
      <Route path="/dashboard" component={DashboardHomePage} />

      {/* ── Staff ──────────────────────────────────────────── */}
      <Route path="/staff/queue" component={QueuePage} />
      <Route path="/staff/metrics" component={MetricsPage} />
      <Route path="/staff/crm" component={CrmPage} />
      <Route path="/staff" component={StaffHomePage} />

      {/* ── Admin ──────────────────────────────────────────── */}
      <Route path="/admin/publication/new" component={NewPublicationPage} />
      <Route path="/admin/publication/:id" component={PublicationDetailPage} />
      <Route path="/admin" component={AdminHomePage} />

      {/* ── Account ────────────────────────────────────────── */}
      <Route path="/account/settings" component={SettingsPage} />

      {/* ── Town (wildcards — MUST be last) ────────────────── */}
      <Route path="/:state/:town/events" component={EventsPage} />
      <Route path="/:state/:town/spotlights" component={SpotlightsPage} />
      <Route path="/:state/:town/submit-event" component={TownSubmitEventPage} />
      <Route path="/:state/:town" component={TownHubPage} />

      {/* ── 404 ────────────────────────────────────────────── */}
      <Route component={NotFoundPage} />
    </Switch>
  )
}

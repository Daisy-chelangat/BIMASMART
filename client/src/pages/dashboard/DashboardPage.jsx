import { Link } from "react-router-dom"
import {
  Shield, CreditCard, AlertCircle, TrendingUp,
  Plus, FileText, ArrowRight, CheckCircle,
  Clock, XCircle, ChevronRight, Tractor, Wallet
} from "lucide-react"
import DashboardLayout from "../../components/layout/DashboardLayout"

// --- MOCK DATA ---
const stats = [
  {
    label: "Active Policies",
    value: "3",
    sub: "All up to date",
    icon: Shield,
    color: "bg-emerald-50",
    iconColor: "text-emerald-600",
    border: "border-emerald-100",
    trend: "+1 this month",
    trendUp: true,
  },
  {
    label: "Next Payment",
    value: "KES 150",
    sub: "Due in 3 days",
    icon: CreditCard,
    color: "bg-blue-50",
    iconColor: "text-blue-600",
    border: "border-blue-100",
    trend: "Mar 29, 2024",
    trendUp: null,
  },
  {
    label: "Open Claims",
    value: "1",
    sub: "Under review",
    icon: AlertCircle,
    color: "bg-amber-50",
    iconColor: "text-amber-600",
    border: "border-amber-100",
    trend: "Submitted 2 days ago",
    trendUp: null,
  },
  {
    label: "Total Premiums Paid",
    value: "KES 2,400",
    sub: "Since Jan 2024",
    icon: Wallet,
    color: "bg-purple-50",
    iconColor: "text-purple-600",
    border: "border-purple-100",
    trend: "KES 600 this month",
    trendUp: true,
  },
]

const policies = [
  {
    id: 1,
    name: "Crop Insurance",
    swahili: "Bima ya Mazao",
    icon: "🌾",
    status: "active",
    premium: "KES 50/week",
    nextPayment: "Mar 29, 2024",
    coverage: "KES 50,000",
    expiry: "Dec 31, 2024",
  },
  {
    id: 2,
    name: "Livestock Insurance",
    swahili: "Bima ya Mifugo",
    icon: "🐄",
    status: "active",
    premium: "KES 100/week",
    nextPayment: "Mar 29, 2024",
    coverage: "KES 80,000",
    expiry: "Dec 31, 2024",
  },
  {
    id: 3,
    name: "Farm Equipment",
    swahili: "Bima ya Zana",
    icon: "🚜",
    status: "suspended",
    premium: "KES 150/week",
    nextPayment: "Overdue",
    coverage: "KES 30,000",
    expiry: "Dec 31, 2024",
  },
]

const payments = [
  { id: 1, policy: "Crop Insurance", amount: "KES 50", date: "Mar 22, 2024", ref: "MPE7X92K", status: "success" },
  { id: 2, policy: "Livestock Insurance", amount: "KES 100", date: "Mar 22, 2024", ref: "MPE4T31L", status: "success" },
  { id: 3, policy: "Farm Equipment", amount: "KES 150", date: "Mar 15, 2024", ref: "MPE9R82M", status: "failed" },
]

const claims = [
  {
    id: 1,
    ref: "CLM-2024-001",
    policy: "Crop Insurance",
    incident: "Drought Damage",
    date: "Mar 20, 2024",
    amount: "KES 25,000",
    status: "under_review",
  },
]

// --- HELPERS ---
const StatusBadge = ({ status }) => {
  const config = {
    active: { label: "Active", className: "bg-emerald-100 text-emerald-700" },
    suspended: { label: "Suspended", className: "bg-amber-100 text-amber-700" },
    expired: { label: "Expired", className: "bg-red-100 text-red-700" },
    success: { label: "Paid", className: "bg-emerald-100 text-emerald-700" },
    failed: { label: "Failed", className: "bg-red-100 text-red-700" },
    under_review: { label: "Under Review", className: "bg-blue-100 text-blue-700" },
    approved: { label: "Approved", className: "bg-emerald-100 text-emerald-700" },
    rejected: { label: "Rejected", className: "bg-red-100 text-red-700" },
    paid: { label: "Paid", className: "bg-purple-100 text-purple-700" },
  }
  const c = config[status] || config.active
  return (
    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${c.className}`}>
      {c.label}
    </span>
  )
}

const ClaimStatusIcon = ({ status }) => {
  if (status === "approved" || status === "paid") return <CheckCircle className="w-4 h-4 text-emerald-500" />
  if (status === "rejected") return <XCircle className="w-4 h-4 text-red-500" />
  return <Clock className="w-4 h-4 text-blue-500" />
}

// --- DASHBOARD PAGE ---
const DashboardPage = () => {
  return (
    <DashboardLayout>
      <div className="space-y-6 max-w-7xl mx-auto">

        {/* Page Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-black text-gray-900" style={{ fontFamily: "'Sora', sans-serif" }}>
              Habari, Kamau! 👋
            </h1>
            <p className="text-gray-500 text-sm mt-0.5">Here's an overview of your insurance portfolio</p>
          </div>
          <Link to="/dashboard/policies/plans"
            className="hidden sm:flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm px-5 py-2.5 rounded-xl transition-all hover:shadow-lg hover:shadow-emerald-200">
            <Plus className="w-4 h-4" />
            New Policy
          </Link>
        </div>

        {/* Stat Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, i) => (
            <div key={i} className={`bg-white rounded-2xl border ${stat.border} p-5 hover:shadow-md transition-shadow`}>
              <div className="flex items-start justify-between">
                <div className={`w-10 h-10 ${stat.color} rounded-xl flex items-center justify-center`}>
                  <stat.icon className={`w-5 h-5 ${stat.iconColor}`} />
                </div>
                {stat.trendUp !== null && (
                  <div className="flex items-center gap-1">
                    <TrendingUp className="w-3 h-3 text-emerald-500" />
                  </div>
                )}
              </div>
              <div className="mt-3">
                <p className="text-2xl font-black text-gray-900" style={{ fontFamily: "'Sora', sans-serif" }}>
                  {stat.value}
                </p>
                <p className="text-xs font-semibold text-gray-500 mt-0.5">{stat.label}</p>
                <p className="text-xs text-gray-400 mt-1">{stat.trend}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { icon: Plus, label: "Buy Policy", sub: "New coverage", path: "/dashboard/policies/plans", color: "bg-emerald-600 hover:bg-emerald-700 text-white" },
            { icon: FileText, label: "File Claim", sub: "Report incident", path: "/dashboard/claims/new", color: "bg-blue-600 hover:bg-blue-700 text-white" },
            { icon: CreditCard, label: "Pay Premium", sub: "Via M-Pesa", path: "/dashboard/payments", color: "bg-amber-500 hover:bg-amber-600 text-white" },
            { icon: Tractor, label: "My Assets", sub: "View registered", path: "/dashboard/assets", color: "bg-purple-600 hover:bg-purple-700 text-white" },
          ].map((action, i) => (
            <Link key={i} to={action.path}
              className={`${action.color} rounded-2xl p-4 flex flex-col gap-2 transition-all hover:shadow-lg hover:-translate-y-0.5`}>
              <action.icon className="w-5 h-5" />
              <div>
                <p className="font-bold text-sm">{action.label}</p>
                <p className="text-xs opacity-75">{action.sub}</p>
              </div>
            </Link>
          ))}
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-3 gap-6">

          {/* My Policies — 2 cols */}
          <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
              <h2 className="font-bold text-gray-900">My Policies</h2>
              <Link to="/dashboard/policies" className="text-xs text-emerald-600 font-semibold flex items-center gap-1 hover:text-emerald-700">
                View all <ChevronRight className="w-3 h-3" />
              </Link>
            </div>

            <div className="divide-y divide-gray-50">
              {policies.map((policy) => (
                <div key={policy.id} className="px-6 py-4 hover:bg-gray-50 transition-colors">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center text-xl flex-shrink-0">
                        {policy.icon}
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900 text-sm">{policy.name}</p>
                        <p className="text-xs text-gray-400 italic">{policy.swahili}</p>
                        <p className="text-xs text-gray-500 mt-1">Coverage: <span className="font-semibold text-gray-700">{policy.coverage}</span></p>
                      </div>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <StatusBadge status={policy.status} />
                      <p className="text-xs text-gray-400 mt-1.5">{policy.premium}</p>
                      <p className={`text-xs mt-0.5 font-medium ${policy.nextPayment === "Overdue" ? "text-red-500" : "text-gray-400"}`}>
                        {policy.nextPayment === "Overdue" ? "⚠ " : "Next: "}{policy.nextPayment}
                      </p>
                    </div>
                  </div>

                  {/* Action buttons */}
                  <div className="flex gap-2 mt-3">
                    {policy.status === "suspended" ? (
                      <Link to="/dashboard/payments"
                        className="text-xs bg-amber-500 hover:bg-amber-600 text-white font-semibold px-3 py-1.5 rounded-lg transition-colors">
                        Pay Now to Reactivate
                      </Link>
                    ) : (
                      <Link to={`/dashboard/claims/new`}
                        className="text-xs bg-blue-50 hover:bg-blue-100 text-blue-600 font-semibold px-3 py-1.5 rounded-lg transition-colors">
                        File Claim
                      </Link>
                    )}
                    <Link to={`/dashboard/policies/${policy.id}`}
                      className="text-xs bg-gray-100 hover:bg-gray-200 text-gray-600 font-semibold px-3 py-1.5 rounded-lg transition-colors">
                      View Details
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right column */}
          <div className="space-y-6">

            {/* Recent Claims */}
            <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
              <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
                <h2 className="font-bold text-gray-900">Recent Claims</h2>
                <Link to="/dashboard/claims" className="text-xs text-emerald-600 font-semibold flex items-center gap-1 hover:text-emerald-700">
                  View all <ChevronRight className="w-3 h-3" />
                </Link>
              </div>

              {claims.length === 0 ? (
                <div className="px-5 py-8 text-center">
                  <p className="text-gray-400 text-sm">No claims yet</p>
                  <Link to="/dashboard/claims/new"
                    className="text-xs text-emerald-600 font-semibold mt-2 inline-block hover:text-emerald-700">
                    File your first claim →
                  </Link>
                </div>
              ) : (
                <div className="divide-y divide-gray-50">
                  {claims.map((claim) => (
                    <div key={claim.id} className="px-5 py-4">
                      <div className="flex items-start gap-3">
                        <ClaimStatusIcon status={claim.status} />
                        <div className="flex-1 min-w-0">
                          <p className="font-semibold text-gray-900 text-sm truncate">{claim.incident}</p>
                          <p className="text-xs text-gray-400 mt-0.5">{claim.policy}</p>
                          <div className="flex items-center justify-between mt-2">
                            <StatusBadge status={claim.status} />
                            <p className="text-xs font-bold text-gray-700">{claim.amount}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Recent Payments */}
            <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
              <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
                <h2 className="font-bold text-gray-900">Recent Payments</h2>
                <Link to="/dashboard/payments" className="text-xs text-emerald-600 font-semibold flex items-center gap-1 hover:text-emerald-700">
                  View all <ChevronRight className="w-3 h-3" />
                </Link>
              </div>
              <div className="divide-y divide-gray-50">
                {payments.map((payment) => (
                  <div key={payment.id} className="px-5 py-3 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs
                        ${payment.status === "success" ? "bg-emerald-100" : "bg-red-100"}`}>
                        {payment.status === "success" ? "✓" : "✗"}
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-gray-800 truncate max-w-28">{payment.policy}</p>
                        <p className="text-xs text-gray-400">{payment.date}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className={`text-sm font-bold ${payment.status === "success" ? "text-emerald-600" : "text-red-500"}`}>
                        {payment.amount}
                      </p>
                      <StatusBadge status={payment.status} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>

        {/* Suspended Policy Alert */}
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 flex items-start gap-4">
          <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center flex-shrink-0">
            <AlertCircle className="w-5 h-5 text-amber-600" />
          </div>
          <div className="flex-1">
            <p className="font-bold text-amber-800 text-sm">Policy Suspended — Farm Equipment</p>
            <p className="text-amber-700 text-xs mt-1">
              Your Farm Equipment policy is suspended due to a missed payment.
              Pay KES 150 now to reactivate your coverage immediately.
            </p>
          </div>
          <Link to="/dashboard/payments"
            className="flex-shrink-0 bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs px-4 py-2 rounded-xl transition-colors">
            Pay Now
          </Link>
        </div>

      </div>
    </DashboardLayout>
  )
}

export default DashboardPage
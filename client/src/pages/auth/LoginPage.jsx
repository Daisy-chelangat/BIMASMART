import { useState } from "react"
import { Link } from "react-router-dom"
import { Eye, EyeOff, Leaf, Phone, Lock, ArrowRight, Loader2 } from "lucide-react"

const LoginPage = () => {
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({ phone: "", password: "" })
  const [errors, setErrors] = useState({})

  const validate = () => {
    const newErrors = {}
    if (!form.phone) newErrors.phone = "Phone number is required"
    else if (!/^(\+254|0)[17]\d{8}$/.test(form.phone)) newErrors.phone = "Enter a valid Kenyan phone number"
    if (!form.password) newErrors.password = "Password is required"
    else if (form.password.length < 6) newErrors.password = "Password must be at least 6 characters"
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return
    setLoading(true)
    // TODO: connect to API
    setTimeout(() => setLoading(false), 2000)
  }

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setErrors({ ...errors, [e.target.name]: "" })
  }

  return (
    <div className="min-h-screen flex">
      {/* Left — Image Panel */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1200&auto=format&fit=crop&q=80')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-950/90 to-green-800/85" />

        <div className="relative z-10 flex flex-col justify-between p-12 w-full">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-9 h-9 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center border border-white/30">
              <Leaf className="w-5 h-5 text-white" />
            </div>
            <span className="text-2xl font-black text-white" style={{ fontFamily: "'Sora', sans-serif" }}>
              Bima<span className="text-emerald-300">Smart</span>
            </span>
          </Link>

          {/* Center content */}
          <div className="space-y-6">
            <div className="w-16 h-1 bg-emerald-400 rounded-full" />
            <h2 className="text-4xl font-black text-white leading-tight" style={{ fontFamily: "'Sora', sans-serif" }}>
              Karibu Tena!
              <span className="block text-emerald-300">Welcome Back.</span>
            </h2>
            <p className="text-emerald-100/70 text-lg leading-relaxed max-w-sm">
              Your protection is just one login away. Access your policies, payments, and claims instantly.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4 pt-4">
              {[
                { value: "10K+", label: "Protected Users" },
                { value: "48hrs", label: "Claim Payout" },
                { value: "KES 5M+", label: "Claims Paid" },
                { value: "98%", label: "Satisfaction" },
              ].map((stat, i) => (
                <div key={i} className="bg-white/10 backdrop-blur-sm border border-white/10 rounded-2xl p-4">
                  <p className="text-2xl font-black text-emerald-300" style={{ fontFamily: "'Sora', sans-serif" }}>{stat.value}</p>
                  <p className="text-white/60 text-xs mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom */}
          <p className="text-white/30 text-xs">© 2024 BimaSmart. All rights reserved.</p>
        </div>
      </div>

      {/* Right — Form Panel */}
      <div className="w-full lg:w-1/2 flex items-center justify-center bg-white px-6 py-12">
        <div className="w-full max-w-md">

          {/* Mobile Logo */}
          <Link to="/" className="lg:hidden flex items-center gap-2 mb-10 justify-center">
            <div className="w-9 h-9 bg-emerald-600 rounded-xl flex items-center justify-center">
              <Leaf className="w-5 h-5 text-white" />
            </div>
            <span className="text-2xl font-black text-gray-900" style={{ fontFamily: "'Sora', sans-serif" }}>
              Bima<span className="text-emerald-600">Smart</span>
            </span>
          </Link>

          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-black text-gray-900" style={{ fontFamily: "'Sora', sans-serif" }}>
              Sign In
            </h1>
            <p className="text-gray-500 mt-2">
              Don't have an account?{" "}
              <Link to="/register" className="text-emerald-600 font-semibold hover:text-emerald-700 transition-colors">
                Register here
              </Link>
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Phone Number */}
            <div className="space-y-1.5">
              <label className="text-sm font-semibold text-gray-700">Phone Number</label>
              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 flex items-center gap-2">
                  <Phone className="w-4 h-4 text-gray-400" />
                  <span className="text-sm text-gray-400 border-r border-gray-200 pr-2">+254</span>
                </div>
                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="0712 345 678"
                  className={`w-full pl-24 pr-4 py-3.5 rounded-xl border text-sm transition-all outline-none
                    ${errors.phone
                      ? "border-red-300 bg-red-50 focus:border-red-400 focus:ring-2 focus:ring-red-100"
                      : "border-gray-200 bg-gray-50 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 focus:bg-white"
                    }`}
                />
              </div>
              {errors.phone && <p className="text-red-500 text-xs flex items-center gap-1">⚠ {errors.phone}</p>}
            </div>

            {/* Password */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center">
                <label className="text-sm font-semibold text-gray-700">Password</label>
                <Link to="/forgot-password" className="text-xs text-emerald-600 hover:text-emerald-700 font-medium">
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2">
                  <Lock className="w-4 h-4 text-gray-400" />
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  className={`w-full pl-11 pr-12 py-3.5 rounded-xl border text-sm transition-all outline-none
                    ${errors.password
                      ? "border-red-300 bg-red-50 focus:border-red-400 focus:ring-2 focus:ring-red-100"
                      : "border-gray-200 bg-gray-50 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 focus:bg-white"
                    }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {errors.password && <p className="text-red-500 text-xs flex items-center gap-1">⚠ {errors.password}</p>}
            </div>

            {/* Remember me */}
            <div className="flex items-center gap-2">
              <input type="checkbox" id="remember" className="w-4 h-4 accent-emerald-600 rounded" />
              <label htmlFor="remember" className="text-sm text-gray-600">Remember me for 30 days</label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:opacity-70 disabled:cursor-not-allowed text-white font-bold py-3.5 rounded-xl transition-all flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-emerald-200 hover:-translate-y-0.5"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Signing in...
                </>
              ) : (
                <>
                  Sign In
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-4 my-6">
            <div className="flex-1 h-px bg-gray-200" />
            <span className="text-xs text-gray-400 font-medium">OR CONTINUE WITH</span>
            <div className="flex-1 h-px bg-gray-200" />
          </div>

          {/* USSD Option */}
          <button className="w-full border-2 border-gray-200 hover:border-emerald-200 hover:bg-emerald-50 text-gray-700 font-semibold py-3.5 rounded-xl transition-all flex items-center justify-center gap-3 text-sm">
            <span className="text-xl">📱</span>
            Use USSD — Dial *384#
          </button>

          {/* Footer note */}
          <p className="text-center text-xs text-gray-400 mt-8">
            By signing in, you agree to our{" "}
            <a href="#" className="text-emerald-600 hover:underline">Terms of Service</a>
            {" "}and{" "}
            <a href="#" className="text-emerald-600 hover:underline">Privacy Policy</a>
          </p>
        </div>
      </div>
    </div>
  )
}

export default LoginPage
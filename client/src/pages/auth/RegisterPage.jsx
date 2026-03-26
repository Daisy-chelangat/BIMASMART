import { useState } from "react"
import { Link } from "react-router-dom"
import { Eye, EyeOff, Leaf, Phone, Lock, User, CreditCard, ArrowRight, ArrowLeft, Loader2, CheckCircle, Truck, UserCircle } from "lucide-react"

const STEPS = [
  { id: 1, label: "Account", desc: "Basic info" },
  { id: 2, label: "Verify", desc: "OTP" },
  { id: 3, label: "Profile", desc: "Who are you?" },
  { id: 4, label: "Done", desc: "All set!" },
]

const RegisterPage = () => {
  const [step, setStep] = useState(1)
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [otp, setOtp] = useState(["", "", "", "", "", ""])
  const [userType, setUserType] = useState(null)
  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    nationalId: "",
    password: "",
    confirmPassword: "",
    // Farmer fields
    county: "",
    subCounty: "",
    farmLocation: "",
    acreage: "",
    crops: [],
    hasLivestock: false,
    hasEquipment: false,
    // Individual fields
    occupation: "",
    hasAssets: false,
  })
  const [errors, setErrors] = useState({})

  const cropOptions = ["Maize", "Beans", "Wheat", "Rice", "Tea", "Coffee", "Sugarcane", "Vegetables", "Fruits"]
  const counties = ["Nairobi", "Mombasa", "Kisumu", "Nakuru", "Eldoret", "Murang'a", "Kiambu", "Machakos", "Meru", "Nyeri", "Kakamega", "Kisii"]

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setErrors({ ...errors, [e.target.name]: "" })
  }

  const toggleCrop = (crop) => {
    const current = form.crops
    setForm({
      ...form,
      crops: current.includes(crop) ? current.filter(c => c !== crop) : [...current, crop]
    })
  }

  const handleOtpChange = (val, idx) => {
    if (!/^\d?$/.test(val)) return
    const newOtp = [...otp]
    newOtp[idx] = val
    setOtp(newOtp)
    if (val && idx < 5) {
      document.getElementById(`otp-${idx + 1}`)?.focus()
    }
  }

  const handleOtpKeyDown = (e, idx) => {
    if (e.key === "Backspace" && !otp[idx] && idx > 0) {
      document.getElementById(`otp-${idx - 1}`)?.focus()
    }
  }

  const validateStep1 = () => {
    const newErrors = {}
    if (!form.fullName.trim()) newErrors.fullName = "Full name is required"
    if (!form.phone) newErrors.phone = "Phone number is required"
    else if (!/^(\+254|0)[17]\d{8}$/.test(form.phone)) newErrors.phone = "Enter a valid Kenyan phone number"
    if (!form.nationalId) newErrors.nationalId = "National ID is required"
    else if (form.nationalId.length < 7) newErrors.nationalId = "Enter a valid National ID"
    if (!form.password) newErrors.password = "Password is required"
    else if (form.password.length < 6) newErrors.password = "Password must be at least 6 characters"
    if (form.password !== form.confirmPassword) newErrors.confirmPassword = "Passwords do not match"
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleNext = () => {
    if (step === 1 && !validateStep1()) return
    if (step === 2 && otp.join("").length < 6) {
      setErrors({ otp: "Please enter the complete 6-digit OTP" })
      return
    }
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setStep(step + 1)
    }, 1000)
  }

  const handleSubmit = () => {
    if (!userType) {
      setErrors({ userType: "Please select your user type" })
      return
    }
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setStep(4)
    }, 1500)
  }

  return (
    <div className="min-h-screen flex">
      {/* Left Panel */}
      <div className="hidden lg:flex lg:w-5/12 relative overflow-hidden flex-col">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1200&auto=format&fit=crop&q=80')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-950/92 to-green-800/88" />

        <div className="relative z-10 flex flex-col justify-between p-12 h-full">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-9 h-9 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center border border-white/30">
              <Leaf className="w-5 h-5 text-white" />
            </div>
            <span className="text-2xl font-black text-white" style={{ fontFamily: "'Sora', sans-serif" }}>
              Bima<span className="text-emerald-300">Smart</span>
            </span>
          </Link>

          <div className="space-y-6">
            <div className="w-16 h-1 bg-emerald-400 rounded-full" />
            <h2 className="text-4xl font-black text-white leading-tight" style={{ fontFamily: "'Sora', sans-serif" }}>
              Jiunge Nasi.
              <span className="block text-emerald-300">Join Us Today.</span>
            </h2>
            <p className="text-emerald-100/70 leading-relaxed max-w-sm">
              Register in under 2 minutes. No paperwork, no office visits. Just your phone and National ID.
            </p>

            {/* Step indicators on left panel */}
            <div className="space-y-3 pt-4">
              {STEPS.map((s) => (
                <div key={s.id} className={`flex items-center gap-3 transition-all ${step >= s.id ? "opacity-100" : "opacity-30"}`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-all
                    ${step > s.id ? "bg-emerald-400 border-emerald-400 text-emerald-950"
                      : step === s.id ? "bg-white/20 border-emerald-400 text-white"
                      : "bg-transparent border-white/30 text-white/50"}`}>
                    {step > s.id ? <CheckCircle className="w-4 h-4" /> : s.id}
                  </div>
                  <div>
                    <p className={`text-sm font-semibold ${step === s.id ? "text-white" : "text-white/60"}`}>{s.label}</p>
                    <p className="text-white/40 text-xs">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <p className="text-white/30 text-xs">© 2024 BimaSmart. All rights reserved.</p>
        </div>
      </div>

      {/* Right Panel — Form */}
      <div className="w-full lg:w-7/12 flex items-center justify-center bg-white px-6 py-12 overflow-y-auto">
        <div className="w-full max-w-lg">

          {/* Mobile Logo */}
          <Link to="/" className="lg:hidden flex items-center gap-2 mb-8 justify-center">
            <div className="w-9 h-9 bg-emerald-600 rounded-xl flex items-center justify-center">
              <Leaf className="w-5 h-5 text-white" />
            </div>
            <span className="text-2xl font-black text-gray-900" style={{ fontFamily: "'Sora', sans-serif" }}>
              Bima<span className="text-emerald-600">Smart</span>
            </span>
          </Link>

          {/* Mobile Step Bar */}
          <div className="lg:hidden flex items-center gap-2 mb-8">
            {STEPS.map((s) => (
              <div key={s.id} className="flex items-center gap-2 flex-1">
                <div className={`flex-1 h-1.5 rounded-full transition-all ${step > s.id ? "bg-emerald-500" : step === s.id ? "bg-emerald-300" : "bg-gray-100"}`} />
              </div>
            ))}
          </div>

          {/* ===== STEP 1: Account Info ===== */}
          {step === 1 && (
            <div className="space-y-5">
              <div>
                <h1 className="text-3xl font-black text-gray-900" style={{ fontFamily: "'Sora', sans-serif" }}>Create Account</h1>
                <p className="text-gray-500 mt-1">Already have an account?{" "}
                  <Link to="/login" className="text-emerald-600 font-semibold hover:text-emerald-700">Sign in</Link>
                </p>
              </div>

              {/* Full Name */}
              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-gray-700">Full Name</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    name="fullName" value={form.fullName} onChange={handleChange}
                    placeholder="e.g. Kamau Njoroge"
                    className={`w-full pl-11 pr-4 py-3.5 rounded-xl border text-sm outline-none transition-all
                      ${errors.fullName ? "border-red-300 bg-red-50" : "border-gray-200 bg-gray-50 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 focus:bg-white"}`}
                  />
                </div>
                {errors.fullName && <p className="text-red-500 text-xs">⚠ {errors.fullName}</p>}
              </div>

              {/* Phone */}
              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-gray-700">Phone Number</label>
                <div className="relative">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 flex items-center gap-2">
                    <Phone className="w-4 h-4 text-gray-400" />
                    <span className="text-sm text-gray-400 border-r border-gray-200 pr-2">+254</span>
                  </div>
                  <input
                    name="phone" value={form.phone} onChange={handleChange}
                    placeholder="0712 345 678" type="tel"
                    className={`w-full pl-24 pr-4 py-3.5 rounded-xl border text-sm outline-none transition-all
                      ${errors.phone ? "border-red-300 bg-red-50" : "border-gray-200 bg-gray-50 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 focus:bg-white"}`}
                  />
                </div>
                {errors.phone && <p className="text-red-500 text-xs">⚠ {errors.phone}</p>}
              </div>

              {/* National ID */}
              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-gray-700">National ID Number</label>
                <div className="relative">
                  <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    name="nationalId" value={form.nationalId} onChange={handleChange}
                    placeholder="e.g. 12345678"
                    className={`w-full pl-11 pr-4 py-3.5 rounded-xl border text-sm outline-none transition-all
                      ${errors.nationalId ? "border-red-300 bg-red-50" : "border-gray-200 bg-gray-50 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 focus:bg-white"}`}
                  />
                </div>
                {errors.nationalId && <p className="text-red-500 text-xs">⚠ {errors.nationalId}</p>}
              </div>

              {/* Password */}
              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-gray-700">Password</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password" value={form.password} onChange={handleChange}
                    placeholder="Min. 6 characters"
                    className={`w-full pl-11 pr-12 py-3.5 rounded-xl border text-sm outline-none transition-all
                      ${errors.password ? "border-red-300 bg-red-50" : "border-gray-200 bg-gray-50 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 focus:bg-white"}`}
                  />
                  <button type="button" onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                {errors.password && <p className="text-red-500 text-xs">⚠ {errors.password}</p>}
              </div>

              {/* Confirm Password */}
              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-gray-700">Confirm Password</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="password"
                    name="confirmPassword" value={form.confirmPassword} onChange={handleChange}
                    placeholder="Repeat your password"
                    className={`w-full pl-11 pr-4 py-3.5 rounded-xl border text-sm outline-none transition-all
                      ${errors.confirmPassword ? "border-red-300 bg-red-50" : "border-gray-200 bg-gray-50 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 focus:bg-white"}`}
                  />
                </div>
                {errors.confirmPassword && <p className="text-red-500 text-xs">⚠ {errors.confirmPassword}</p>}
              </div>

              <button onClick={handleNext} disabled={loading}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3.5 rounded-xl transition-all flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-emerald-200">
                {loading ? <><Loader2 className="w-4 h-4 animate-spin" /> Sending OTP...</> : <>Continue <ArrowRight className="w-4 h-4" /></>}
              </button>
            </div>
          )}

          {/* ===== STEP 2: OTP Verification ===== */}
          {step === 2 && (
            <div className="space-y-6">
              <div>
                <h1 className="text-3xl font-black text-gray-900" style={{ fontFamily: "'Sora', sans-serif" }}>Verify Phone</h1>
                <p className="text-gray-500 mt-2">
                  We sent a 6-digit code to{" "}
                  <span className="font-semibold text-gray-800">{form.phone}</span>
                </p>
              </div>

              <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-4 text-sm text-emerald-700">
                📱 Check your SMS for the verification code
              </div>

              {/* OTP Input */}
              <div>
                <label className="text-sm font-semibold text-gray-700 block mb-3">Enter 6-digit OTP</label>
                <div className="flex gap-3">
                  {otp.map((val, idx) => (
                    <input
                      key={idx}
                      id={`otp-${idx}`}
                      type="text"
                      inputMode="numeric"
                      maxLength={1}
                      value={val}
                      onChange={(e) => handleOtpChange(e.target.value, idx)}
                      onKeyDown={(e) => handleOtpKeyDown(e, idx)}
                      className={`w-12 h-14 text-center text-xl font-bold rounded-xl border-2 outline-none transition-all
                        ${val ? "border-emerald-400 bg-emerald-50 text-emerald-700" : "border-gray-200 bg-gray-50 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100"}`}
                    />
                  ))}
                </div>
                {errors.otp && <p className="text-red-500 text-xs mt-2">⚠ {errors.otp}</p>}
              </div>

              <p className="text-sm text-gray-500">
                Didn't receive the code?{" "}
                <button className="text-emerald-600 font-semibold hover:text-emerald-700">Resend OTP</button>
              </p>

              <div className="flex gap-3">
                <button onClick={() => setStep(1)}
                  className="flex-1 border-2 border-gray-200 text-gray-700 font-semibold py-3.5 rounded-xl hover:border-gray-300 flex items-center justify-center gap-2">
                  <ArrowLeft className="w-4 h-4" /> Back
                </button>
                <button onClick={handleNext} disabled={loading}
                  className="flex-2 flex-grow bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3.5 rounded-xl transition-all flex items-center justify-center gap-2">
                  {loading ? <><Loader2 className="w-4 h-4 animate-spin" /> Verifying...</> : <>Verify <ArrowRight className="w-4 h-4" /></>}
                </button>
              </div>
            </div>
          )}

          {/* ===== STEP 3: Profile Setup ===== */}
          {step === 3 && (
            <div className="space-y-6">
              <div>
                <h1 className="text-3xl font-black text-gray-900" style={{ fontFamily: "'Sora', sans-serif" }}>Your Profile</h1>
                <p className="text-gray-500 mt-1">Tell us about yourself so we can serve you better</p>
              </div>

              {/* User Type Selection */}
              <div className="space-y-3">
                <label className="text-sm font-semibold text-gray-700">I am a...</label>
                <div className="grid grid-cols-2 gap-4">
                  <button onClick={() => { setUserType("farmer"); setErrors({}) }}
                    className={`p-5 rounded-2xl border-2 text-left transition-all ${userType === "farmer" ? "border-emerald-500 bg-emerald-50" : "border-gray-200 hover:border-emerald-200"}`}>
                    <Truck className={`w-7 h-7 mb-2 ${userType === "farmer" ? "text-emerald-600" : "text-gray-400"}`} />
                    <p className={`font-bold text-sm ${userType === "farmer" ? "text-emerald-700" : "text-gray-700"}`}>Farmer</p>
                    <p className="text-xs text-gray-400 mt-0.5">Crops, livestock, equipment</p>
                  </button>
                  <button onClick={() => { setUserType("individual"); setErrors({}) }}
                    className={`p-5 rounded-2xl border-2 text-left transition-all ${userType === "individual" ? "border-blue-500 bg-blue-50" : "border-gray-200 hover:border-blue-200"}`}>
                    <UserCircle className={`w-7 h-7 mb-2 ${userType === "individual" ? "text-blue-600" : "text-gray-400"}`} />
                    <p className={`font-bold text-sm ${userType === "individual" ? "text-blue-700" : "text-gray-700"}`}>Individual</p>
                    <p className="text-xs text-gray-400 mt-0.5">Personal accident, assets</p>
                  </button>
                </div>
                {errors.userType && <p className="text-red-500 text-xs">⚠ {errors.userType}</p>}
              </div>

              {/* County */}
              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-gray-700">County</label>
                <select name="county" value={form.county} onChange={handleChange}
                  className="w-full px-4 py-3.5 rounded-xl border border-gray-200 bg-gray-50 text-sm outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 focus:bg-white">
                  <option value="">Select your county</option>
                  {counties.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>

              {/* Farmer-specific fields */}
              {userType === "farmer" && (
                <div className="space-y-4 p-4 bg-emerald-50 rounded-2xl border border-emerald-100">
                  <p className="text-sm font-bold text-emerald-700">🌾 Farm Details</p>

                  <div className="space-y-1.5">
                    <label className="text-sm font-semibold text-gray-700">Farm Location</label>
                    <input name="farmLocation" value={form.farmLocation} onChange={handleChange}
                      placeholder="e.g. Murang'a, Kiharu"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100" />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-sm font-semibold text-gray-700">Total Acreage</label>
                    <input name="acreage" value={form.acreage} onChange={handleChange}
                      placeholder="e.g. 2.5 acres" type="number"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100" />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-gray-700">What do you grow? (select all)</label>
                    <div className="flex flex-wrap gap-2">
                      {cropOptions.map(crop => (
                        <button key={crop} type="button" onClick={() => toggleCrop(crop)}
                          className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all
                            ${form.crops.includes(crop) ? "bg-emerald-500 text-white border-emerald-500" : "bg-white text-gray-600 border-gray-200 hover:border-emerald-300"}`}>
                          {crop}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" checked={form.hasLivestock}
                        onChange={e => setForm({ ...form, hasLivestock: e.target.checked })}
                        className="w-4 h-4 accent-emerald-600" />
                      <span className="text-sm text-gray-700">I have livestock</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" checked={form.hasEquipment}
                        onChange={e => setForm({ ...form, hasEquipment: e.target.checked })}
                        className="w-4 h-4 accent-emerald-600" />
                      <span className="text-sm text-gray-700">I have equipment</span>
                    </label>
                  </div>
                </div>
              )}

              {/* Individual-specific fields */}
              {userType === "individual" && (
                <div className="space-y-4 p-4 bg-blue-50 rounded-2xl border border-blue-100">
                  <p className="text-sm font-bold text-blue-700">👤 Personal Details</p>
                  <div className="space-y-1.5">
                    <label className="text-sm font-semibold text-gray-700">Occupation</label>
                    <input name="occupation" value={form.occupation} onChange={handleChange}
                      placeholder="e.g. Boda boda rider, Vendor, Landlord"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100" />
                  </div>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" checked={form.hasAssets}
                      onChange={e => setForm({ ...form, hasAssets: e.target.checked })}
                      className="w-4 h-4 accent-blue-600" />
                    <span className="text-sm text-gray-700">I have assets to insure (rentals, motorbike, electronics)</span>
                  </label>
                </div>
              )}

              <div className="flex gap-3">
                <button onClick={() => setStep(2)}
                  className="flex-1 border-2 border-gray-200 text-gray-700 font-semibold py-3.5 rounded-xl hover:border-gray-300 flex items-center justify-center gap-2">
                  <ArrowLeft className="w-4 h-4" /> Back
                </button>
                <button onClick={handleSubmit} disabled={loading}
                  className="flex-grow bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3.5 rounded-xl transition-all flex items-center justify-center gap-2">
                  {loading ? <><Loader2 className="w-4 h-4 animate-spin" /> Creating account...</> : <>Create Account <ArrowRight className="w-4 h-4" /></>}
                </button>
              </div>
            </div>
          )}

          {/* ===== STEP 4: Success ===== */}
          {step === 4 && (
            <div className="text-center space-y-6 py-8">
              <div className="w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle className="w-12 h-12 text-emerald-600" />
              </div>
              <div>
                <h1 className="text-3xl font-black text-gray-900" style={{ fontFamily: "'Sora', sans-serif" }}>
                  Hongera! 🎉
                </h1>
                <p className="text-emerald-600 font-semibold text-lg mt-1">Welcome to BimaSmart!</p>
                <p className="text-gray-500 mt-3 leading-relaxed">
                  Your account has been created successfully, {form.fullName.split(" ")[0]}!
                  You can now explore plans and start protecting what matters most.
                </p>
              </div>

              <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-5 text-left space-y-2">
                <p className="text-sm font-bold text-emerald-700">✅ What's next?</p>
                <p className="text-sm text-gray-600">• Browse and subscribe to an insurance plan</p>
                <p className="text-sm text-gray-600">• Register your farm or assets</p>
                <p className="text-sm text-gray-600">• Pay via M-Pesa to activate coverage</p>
              </div>

              <Link to="/dashboard"
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-4 rounded-xl transition-all flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-emerald-200">
                Go to Dashboard
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default RegisterPage
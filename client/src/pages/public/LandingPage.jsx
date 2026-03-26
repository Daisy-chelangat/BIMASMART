import { useState, useEffect } from "react"
import { Menu, X, Shield, Smartphone, CreditCard, CheckCircle, ChevronRight, Leaf, Users, TrendingUp, Star, Phone, Mail, MapPin } from "lucide-react"

// --- DATA ---
const navLinks = [
  { label: "How It Works", href: "#how-it-works" },
  { label: "Plans", href: "#plans" },
  { label: "Why Us", href: "#why-us" },
  { label: "FAQ", href: "#faq" },
]

const steps = [
  { icon: Smartphone, step: "01", title: "Jiandikishe", subtitle: "Register", desc: "Sign up with your phone number and National ID. No paperwork, no office visits — just your phone." },
  { icon: CreditCard, step: "02", title: "Chagua Mpango", subtitle: "Choose a Plan", desc: "Pick the insurance plan that fits your life. Pay daily, weekly, or monthly via M-Pesa." },
  { icon: CheckCircle, step: "03", title: "Lipa Madai", subtitle: "Get Paid", desc: "File a claim in minutes. Get your M-Pesa payout within 24–48 hours. No delays." },
]

const plans = [
  {
    icon: "🌾",
    name: "Crop Insurance",
    swahili: "Bima ya Mazao",
    tag: "Farmer",
    tagColor: "bg-emerald-100 text-emerald-700",
    covers: ["Drought damage", "Flood damage", "Pest infestation", "Crop failure"],
    premium: "KES 50",
    period: "/ week",
    color: "from-emerald-500 to-green-600",
    border: "border-emerald-200",
  },
  {
    icon: "🐄",
    name: "Livestock Insurance",
    swahili: "Bima ya Mifugo",
    tag: "Farmer",
    tagColor: "bg-emerald-100 text-emerald-700",
    covers: ["Animal death", "Disease outbreak", "Theft", "Injury"],
    premium: "KES 100",
    period: "/ week",
    color: "from-amber-500 to-orange-500",
    border: "border-amber-200",
    popular: true,
  },
  {
    icon: "🏠",
    name: "Asset Insurance",
    swahili: "Bima ya Mali",
    tag: "Individual",
    tagColor: "bg-blue-100 text-blue-700",
    covers: ["Rental damage", "Motorbike theft", "Electronics loss", "Fire damage"],
    premium: "KES 100",
    period: "/ week",
    color: "from-blue-500 to-indigo-600",
    border: "border-blue-200",
  },
  {
    icon: "🏥",
    name: "Personal Accident",
    swahili: "Bima ya Ajali",
    tag: "Individual",
    tagColor: "bg-blue-100 text-blue-700",
    covers: ["Accident injury", "Hospitalization", "Disability cover", "Death benefit"],
    premium: "KES 50",
    period: "/ week",
    color: "from-rose-500 to-pink-600",
    border: "border-rose-200",
  },
]

const whyUs = [
  { icon: "📱", title: "Mobile First", desc: "Everything works on your phone. Register, pay, and claim without visiting any office." },
  { icon: "⚡", title: "Instant Payouts", desc: "Approved claims are paid directly to your M-Pesa within 24–48 hours." },
  { icon: "📄", title: "No Paperwork", desc: "Register with just your phone number and National ID. That's all we need." },
  { icon: "💳", title: "Pay As You Go", desc: "No fixed monthly bills. Pay daily or weekly based on what you can afford." },
  { icon: "🔒", title: "Transparent & Secure", desc: "Track every shilling you pay. Full visibility into your policy and claims." },
  { icon: "🤝", title: "Local Support", desc: "Customer support in Swahili and English. We understand your needs." },
]

const stats = [
  { value: "10,000+", label: "Watu Waliolindwa", sub: "People Protected" },
  { value: "KES 5M+", label: "Madai Yalipwa", sub: "Claims Paid Out" },
  { value: "98%", label: "Kuridhika", sub: "Satisfaction Rate" },
  { value: "48hrs", label: "Malipo ya Haraka", sub: "Fast Payouts" },
]

const testimonials = [
  {
    name: "Kamau Njoroge",
    role: "Farmer, Murang'a",
    avatar: "KN",
    color: "bg-emerald-500",
    text: "Mvua iliharibu mazao yangu yote. BimaSmart walinilipa ndani ya siku mbili. Sasa ninaweza kupanda tena bila hofu.",
    translation: "Rain destroyed all my crops. BimaSmart paid me within two days. Now I can plant again without fear.",
    rating: 5,
  },
  {
    name: "Wanjiru Muthoni",
    role: "Vendor, Githurai",
    avatar: "WM",
    color: "bg-blue-500",
    text: "Piki yangu iliibwa usiku. Nilifungua madai asubuhi na pesa zilikuwa M-Pesa yangu kesho yake. Nashukuru sana!",
    translation: "My motorbike was stolen at night. I filed a claim in the morning and money was in my M-Pesa the next day.",
    rating: 5,
  },
  {
    name: "Otieno Achieng",
    role: "Landlord, Kisumu",
    avatar: "OA",
    color: "bg-amber-500",
    text: "Nilikuwa nadhani bima ni ya matajiri tu. BimaSmart imenionyesha tofauti. Bei nafuu na huduma bora.",
    translation: "I thought insurance was only for the rich. BimaSmart has shown me differently. Affordable and excellent service.",
    rating: 5,
  },
]

const faqs = [
  { q: "How do I register?", a: "Simply download the app or visit our website, enter your phone number and National ID, verify with OTP, and you're ready to choose a plan." },
  { q: "How do I pay premiums?", a: "You pay through M-Pesa. We send you an STK push to your phone — just enter your PIN and it's done. You can set up daily, weekly, or monthly payments." },
  { q: "How long does a claim take?", a: "Once you submit your claim with evidence, our team reviews it within 24 hours. If approved, M-Pesa payout is sent within 48 hours." },
  { q: "What if I miss a payment?", a: "You have a 3-day grace period. After that, your policy is temporarily suspended but not cancelled. You can reactivate by catching up on payments." },
  { q: "Do I need a smartphone?", a: "No! BimaSmart works on basic phones too via USSD (*384#). A smartphone gives you more features but is not required." },
]

// --- COMPONENTS ---
const Navbar = ({ scrolled }) => {
  const [open, setOpen] = useState(false)
  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-white/95 backdrop-blur-md shadow-sm" : "bg-transparent"}`}>
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-emerald-500 to-green-600 rounded-lg flex items-center justify-center">
            <Leaf className="w-4 h-4 text-white" />
          </div>
          <span className="text-xl font-bold text-gray-900" style={{ fontFamily: "'Sora', sans-serif" }}>
            Bima<span className="text-emerald-600">Smart</span>
          </span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map(link => (
            <a key={link.label} href={link.href} className="text-sm font-medium text-gray-600 hover:text-emerald-600 transition-colors">
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-3">
          <a href="/login" className="text-sm font-semibold text-gray-700 hover:text-emerald-600 transition-colors px-4 py-2">
            Login
          </a>
          <a href="/register" className="text-sm font-semibold bg-emerald-600 text-white px-5 py-2.5 rounded-full hover:bg-emerald-700 transition-colors">
            Get Started
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button onClick={() => setOpen(!open)} className="md:hidden p-2 text-gray-700">
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-white border-t border-gray-100 px-6 py-4 space-y-4">
          {navLinks.map(link => (
            <a key={link.label} href={link.href} onClick={() => setOpen(false)} className="block text-sm font-medium text-gray-700 py-2">
              {link.label}
            </a>
          ))}
          <div className="pt-4 flex flex-col gap-3">
            <a href="/login" className="text-center text-sm font-semibold text-gray-700 border border-gray-200 py-2.5 rounded-full">Login</a>
            <a href="/register" className="text-center text-sm font-semibold bg-emerald-600 text-white py-2.5 rounded-full">Get Started</a>
          </div>
        </div>
      )}
    </nav>
  )
}

const Hero = () => (
  <section className="relative min-h-screen flex items-center overflow-hidden">
    {/* Background Image */}
    <div
      className="absolute inset-0 bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: "url('https://images.unsplash.com/photo-1500382017468-9049fed747ef')",
      }}
    />

    {/* Dark gradient overlay — keeps text readable while showing image */}
    <div className="absolute inset-0 bg-gradient-to-br from-emerald-950/90 via-green-900/85 to-emerald-800/80" />

    {/* Subtle dot grid on top */}
    <div className="absolute inset-0 opacity-10"
      style={{ backgroundImage: "radial-gradient(circle, #fff 1px, transparent 1px)", backgroundSize: "40px 40px" }} />

    {/* Soft glow blobs */}
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div className="absolute top-20 left-10 w-72 h-72 bg-emerald-400/20 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-green-300/20 rounded-full blur-3xl" />
    </div>

    <div className="relative max-w-6xl mx-auto px-6 py-32 grid md:grid-cols-2 gap-16 items-center">
      {/* Left */}
      <div className="space-y-8">
        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 text-emerald-300 text-xs font-semibold px-4 py-2 rounded-full">
          <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
          Now Available in Kenya 🇰🇪
        </div>

        <h1 className="text-5xl md:text-6xl font-black text-white leading-tight" style={{ fontFamily: "'Sora', sans-serif" }}>
          Bima Rahisi,{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 to-yellow-300">
            Maisha Salama
          </span>
        </h1>

        <p className="text-lg text-emerald-100/80 leading-relaxed max-w-lg">
          Affordable insurance for farmers, vendors, and everyday Kenyans. 
          Pay via M-Pesa, file claims on your phone, get paid in 48 hours.
          <span className="block mt-2 text-emerald-300 font-medium">No paperwork. No office. Just protection.</span>
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          <a href="/register" className="inline-flex items-center justify-center gap-2 bg-emerald-400 hover:bg-emerald-300 text-emerald-950 font-bold px-8 py-4 rounded-full transition-all hover:shadow-lg hover:shadow-emerald-400/30 hover:-translate-y-0.5">
            Anza Sasa — Get Started
            <ChevronRight className="w-4 h-4" />
          </a>
          <a href="#how-it-works" className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-8 py-4 rounded-full border border-white/20 transition-all backdrop-blur-sm">
            Learn How It Works
          </a>
        </div>

        <div className="flex items-center gap-6 pt-4">
          <div className="flex -space-x-3">
            {["KN", "WM", "OA", "JK"].map((init, i) => (
              <div key={i} className={`w-9 h-9 rounded-full border-2 border-emerald-800 flex items-center justify-center text-xs font-bold text-white ${["bg-emerald-500", "bg-blue-500", "bg-amber-500", "bg-rose-500"][i]}`}>
                {init}
              </div>
            ))}
          </div>
          <div>
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />)}
            </div>
            <p className="text-xs text-emerald-300 mt-0.5">Trusted by 10,000+ Kenyans</p>
          </div>
        </div>
      </div>

      {/* Right — Phone Mockup */}
      <div className="hidden md:flex justify-center">
        <div className="relative">
          <div className="w-64 h-[500px] bg-gray-900 rounded-[3rem] border-4 border-gray-700 shadow-2xl overflow-hidden relative">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-6 bg-gray-900 rounded-b-2xl z-10" />
            <div className="h-full bg-gradient-to-b from-emerald-900 to-emerald-950 p-6 pt-10 flex flex-col gap-4">
              <div className="text-center">
                <p className="text-emerald-400 text-xs font-medium">Welcome back</p>
                <p className="text-white font-bold text-lg">Kamau 👋</p>
              </div>
              <div className="bg-gradient-to-r from-emerald-500 to-green-600 rounded-2xl p-4 text-white">
                <p className="text-xs opacity-80">Active Policy</p>
                <p className="font-bold text-sm mt-1">Crop Insurance</p>
                <p className="text-2xl font-black mt-2">KES 50,000</p>
                <p className="text-xs opacity-80 mt-1">Coverage</p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-white/10 rounded-xl p-3 text-center">
                  <p className="text-emerald-300 text-lg font-bold">3</p>
                  <p className="text-white text-xs">Policies</p>
                </div>
                <div className="bg-white/10 rounded-xl p-3 text-center">
                  <p className="text-emerald-300 text-lg font-bold">✓</p>
                  <p className="text-white text-xs">Claim Paid</p>
                </div>
              </div>
              <div className="bg-white/10 rounded-xl p-3">
                <p className="text-white text-xs font-medium">Next Payment</p>
                <div className="flex justify-between items-center mt-1">
                  <p className="text-emerald-300 text-sm font-bold">KES 50</p>
                  <p className="text-white/60 text-xs">in 3 days</p>
                </div>
              </div>
              <button className="bg-emerald-400 text-emerald-950 font-bold text-sm py-3 rounded-xl">
                Pay via M-Pesa
              </button>
            </div>
          </div>
          {/* Floating badges */}
          <div className="absolute -left-12 top-24 bg-white rounded-2xl shadow-xl p-3 flex items-center gap-2">
            <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center text-sm">✅</div>
            <div>
              <p className="text-xs font-bold text-gray-800">Claim Approved!</p>
              <p className="text-xs text-gray-500">KES 12,000 sent</p>
            </div>
          </div>
          <div className="absolute -right-10 bottom-32 bg-white rounded-2xl shadow-xl p-3 flex items-center gap-2">
            <div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center text-sm">📱</div>
            <div>
              <p className="text-xs font-bold text-gray-800">M-Pesa Received</p>
              <p className="text-xs text-gray-500">Just now</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    {/* Bottom wave */}
    <div className="absolute bottom-0 left-0 right-0">
      <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M0 80L1440 80L1440 40C1200 80 960 0 720 40C480 80 240 0 0 40L0 80Z" fill="white" />
      </svg>
    </div>
  </section>
)

const HowItWorks = () => (
  <section id="how-it-works" className="py-24 bg-white">
    <div className="max-w-6xl mx-auto px-6">
      <div className="text-center mb-16">
        <span className="text-emerald-600 font-semibold text-sm uppercase tracking-widest">Simple Process</span>
        <h2 className="text-4xl font-black text-gray-900 mt-3" style={{ fontFamily: "'Sora', sans-serif" }}>
          Jinsi Inavyofanya Kazi
        </h2>
        <p className="text-gray-500 mt-3 text-lg">How It Works — 3 easy steps</p>
      </div>

      <div className="grid md:grid-cols-3 gap-8 relative">
        {/* Connector line */}
        <div className="hidden md:block absolute top-16 left-1/4 right-1/4 h-0.5 bg-gradient-to-r from-emerald-200 via-emerald-400 to-emerald-200" />

        {steps.map((step, i) => (
          <div key={i} className="relative text-center group">
            <div className="relative inline-flex">
              <div className="w-28 h-28 bg-gradient-to-br from-emerald-50 to-green-100 rounded-3xl flex items-center justify-center mx-auto group-hover:scale-105 transition-transform border border-emerald-100">
                <step.icon className="w-10 h-10 text-emerald-600" />
              </div>
              <span className="absolute -top-3 -right-3 w-8 h-8 bg-emerald-600 text-white text-xs font-black rounded-full flex items-center justify-center">
                {step.step}
              </span>
            </div>
            <h3 className="text-xl font-black text-gray-900 mt-6" style={{ fontFamily: "'Sora', sans-serif" }}>
              {step.title}
            </h3>
            <p className="text-emerald-600 font-semibold text-sm mt-1">{step.subtitle}</p>
            <p className="text-gray-500 mt-3 leading-relaxed">{step.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
)

const Stats = () => (
  <section className="py-16 bg-gradient-to-r from-emerald-600 to-green-700">
    <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
      {stats.map((stat, i) => (
        <div key={i} className="text-center">
          <p className="text-4xl font-black text-white" style={{ fontFamily: "'Sora', sans-serif" }}>{stat.value}</p>
          <p className="text-emerald-200 font-semibold text-sm mt-1">{stat.label}</p>
          <p className="text-emerald-300/70 text-xs mt-0.5">{stat.sub}</p>
        </div>
      ))}
    </div>
  </section>
)

const Plans = () => (
  <section id="plans" className="py-24 bg-gray-50">
    <div className="max-w-6xl mx-auto px-6">
      <div className="text-center mb-16">
        <span className="text-emerald-600 font-semibold text-sm uppercase tracking-widest">Coverage Options</span>
        <h2 className="text-4xl font-black text-gray-900 mt-3" style={{ fontFamily: "'Sora', sans-serif" }}>
          Mipango ya Bima
        </h2>
        <p className="text-gray-500 mt-3 text-lg">Insurance Plans — Choose what fits you</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {plans.map((plan, i) => (
          <div key={i} className={`relative bg-white rounded-3xl border-2 ${plan.border} overflow-hidden hover:shadow-xl transition-all hover:-translate-y-1 group`}>
            {plan.popular && (
              <div className="absolute top-4 right-4 bg-amber-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                Popular
              </div>
            )}
            <div className={`h-2 bg-gradient-to-r ${plan.color}`} />
            <div className="p-6">
              <div className="text-4xl mb-4">{plan.icon}</div>
              <span className={`text-xs font-bold px-2 py-1 rounded-full ${plan.tagColor}`}>{plan.tag}</span>
              <h3 className="text-lg font-black text-gray-900 mt-3" style={{ fontFamily: "'Sora', sans-serif" }}>{plan.name}</h3>
              <p className="text-gray-400 text-xs mt-1 italic">{plan.swahili}</p>

              <ul className="mt-4 space-y-2">
                {plan.covers.map((item, j) => (
                  <li key={j} className="flex items-center gap-2 text-sm text-gray-600">
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-6 pt-4 border-t border-gray-100">
                <p className="text-2xl font-black text-gray-900">
                  {plan.premium}<span className="text-sm font-normal text-gray-400">{plan.period}</span>
                </p>
                <button className={`mt-4 w-full py-2.5 rounded-xl text-sm font-bold text-white bg-gradient-to-r ${plan.color} hover:opacity-90 transition-opacity`}>
                  Subscribe Now
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
)

const WhyUs = () => (
  <section id="why-us" className="py-24 bg-white">
    <div className="max-w-6xl mx-auto px-6">
      <div className="text-center mb-16">
        <span className="text-emerald-600 font-semibold text-sm uppercase tracking-widest">Our Advantage</span>
        <h2 className="text-4xl font-black text-gray-900 mt-3" style={{ fontFamily: "'Sora', sans-serif" }}>
          Kwa Nini BimaSmart?
        </h2>
        <p className="text-gray-500 mt-3 text-lg">Why Choose Us</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {whyUs.map((item, i) => (
          <div key={i} className="p-6 rounded-2xl border border-gray-100 hover:border-emerald-200 hover:bg-emerald-50/50 transition-all group">
            <div className="text-3xl mb-4">{item.icon}</div>
            <h3 className="text-lg font-bold text-gray-900 group-hover:text-emerald-700 transition-colors">{item.title}</h3>
            <p className="text-gray-500 mt-2 text-sm leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
)

const Testimonials = () => (
  <section className="py-24 relative overflow-hidden">
    <div className="absolute inset-0 bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: "url('https://images.unsplash.com/photo-1586771107445-d3ca888129ff?w=1800&auto=format&fit=crop&q=80')" }} />
    <div className="absolute inset-0 bg-gradient-to-br from-emerald-950/95 to-green-900/95" />
    <div className="relative z-10 max-w-6xl mx-auto px-6">
      <div className="text-center mb-16">
        <span className="text-emerald-400 font-semibold text-sm uppercase tracking-widest">Testimonials</span>
        <h2 className="text-4xl font-black text-white mt-3" style={{ fontFamily: "'Sora', sans-serif" }}>
          Wanasema Nini?
        </h2>
        <p className="text-emerald-300/70 mt-3 text-lg">What Our Users Say</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {testimonials.map((t, i) => (
          <div key={i} className="bg-white/10 backdrop-blur-sm border border-white/10 rounded-3xl p-6 hover:bg-white/15 transition-all">
            <div className="flex gap-0.5 mb-4">
              {[...Array(t.rating)].map((_, j) => <Star key={j} className="w-4 h-4 fill-yellow-400 text-yellow-400" />)}
            </div>
            <p className="text-white/90 text-sm leading-relaxed italic">"{t.text}"</p>
            <p className="text-emerald-300/60 text-xs mt-3 leading-relaxed">"{t.translation}"</p>
            <div className="flex items-center gap-3 mt-6 pt-4 border-t border-white/10">
              <div className={`w-10 h-10 ${t.color} rounded-full flex items-center justify-center text-white text-xs font-bold`}>
                {t.avatar}
              </div>
              <div>
                <p className="text-white font-semibold text-sm">{t.name}</p>
                <p className="text-emerald-400/70 text-xs">{t.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
)

const FAQ = () => {
  const [open, setOpen] = useState(null)
  return (
    <section id="faq" className="py-24 bg-gray-50">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-emerald-600 font-semibold text-sm uppercase tracking-widest">FAQ</span>
          <h2 className="text-4xl font-black text-gray-900 mt-3" style={{ fontFamily: "'Sora', sans-serif" }}>
            Maswali Yanayoulizwa
          </h2>
          <p className="text-gray-500 mt-3 text-lg">Frequently Asked Questions</p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div key={i} className={`bg-white rounded-2xl border transition-all ${open === i ? "border-emerald-200 shadow-sm" : "border-gray-100"}`}>
              <button onClick={() => setOpen(open === i ? null : i)} className="w-full flex justify-between items-center p-5 text-left">
                <span className="font-semibold text-gray-900 text-sm">{faq.q}</span>
                <ChevronRight className={`w-4 h-4 text-gray-400 transition-transform flex-shrink-0 ml-4 ${open === i ? "rotate-90" : ""}`} />
              </button>
              {open === i && (
                <div className="px-5 pb-5">
                  <p className="text-gray-500 text-sm leading-relaxed">{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

const CTA = () => (
  <section className="py-24 bg-white">
    <div className="max-w-4xl mx-auto px-6 text-center">
      <div className="bg-gradient-to-br from-emerald-600 to-green-700 rounded-3xl p-12 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />
        <div className="relative">
          <div className="text-5xl mb-4">🌿</div>
          <h2 className="text-4xl font-black text-white" style={{ fontFamily: "'Sora', sans-serif" }}>
            Anza Leo. Start Today.
          </h2>
          <p className="text-emerald-100 mt-4 text-lg max-w-xl mx-auto">
            Join thousands of Kenyans who are already protected. Register in under 2 minutes.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
            <a href="/register" className="inline-flex items-center justify-center gap-2 bg-white text-emerald-700 font-bold px-8 py-4 rounded-full hover:bg-emerald-50 transition-colors">
              Create Free Account
              <ChevronRight className="w-4 h-4" />
            </a>
            <a href="tel:+254700000000" className="inline-flex items-center justify-center gap-2 bg-white/20 text-white font-semibold px-8 py-4 rounded-full border border-white/30 hover:bg-white/30 transition-colors">
              <Phone className="w-4 h-4" />
              Call Us
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
)

const Footer = () => (
  <footer className="bg-gray-900 text-gray-400 py-16">
    <div className="max-w-6xl mx-auto px-6">
      <div className="grid md:grid-cols-4 gap-8 mb-12">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 bg-gradient-to-br from-emerald-500 to-green-600 rounded-lg flex items-center justify-center">
              <Leaf className="w-4 h-4 text-white" />
            </div>
            <span className="text-xl font-bold text-white" style={{ fontFamily: "'Sora', sans-serif" }}>
              Bima<span className="text-emerald-400">Smart</span>
            </span>
          </div>
          <p className="text-sm leading-relaxed max-w-xs">
            Affordable, mobile-first insurance for every Kenyan. Protecting farmers, vendors, and individuals since 2024.
          </p>
          <div className="flex gap-4 mt-6">
            {["📘", "🐦", "📸", "▶️"].map((icon, i) => (
              <div key={i} className="w-9 h-9 bg-white/10 rounded-full flex items-center justify-center text-sm hover:bg-emerald-600 transition-colors cursor-pointer">
                {icon}
              </div>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            {["How It Works", "Insurance Plans", "File a Claim", "Register", "Login"].map(link => (
              <li key={link}><a href="#" className="hover:text-emerald-400 transition-colors">{link}</a></li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">Contact Us</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-2"><Phone className="w-4 h-4 text-emerald-400" /> +254 700 000 000</li>
            <li className="flex items-center gap-2"><Mail className="w-4 h-4 text-emerald-400" /> hello@bimasmart.co.ke</li>
            <li className="flex items-center gap-2"><MapPin className="w-4 h-4 text-emerald-400" /> Nairobi, Kenya</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
        <p>© 2024 BimaSmart. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-emerald-400 transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-emerald-400 transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-emerald-400 transition-colors">Cookie Policy</a>
        </div>
      </div>
    </div>
  </footer>
)

// --- MAIN PAGE ---
const LandingPage = () => {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <div className="font-sans">
      <link href="https://fonts.googleapis.com/css2?family=Sora:wght@400;600;700;800;900&display=swap" rel="stylesheet" />
      <Navbar scrolled={scrolled} />
      <Hero />
      <HowItWorks />
      <Stats />
      <Plans />
      <WhyUs />
      <Testimonials />
      <FAQ />
      <CTA />
      <Footer />
    </div>
  )
}

export default LandingPage
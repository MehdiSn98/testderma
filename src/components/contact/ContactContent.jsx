'use client'

import { useState } from 'react'
import { useScrollReveal } from '@/hooks/useScrollReveal'

export default function ContactContent({ settings, services = [] }) {
  const [containerRef, isVisible] = useScrollReveal(0.05)
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    service: '',
    message: '',
  })
  const [submitting, setSubmitting] = useState(false)
  const [feedback, setFeedback] = useState({ type: '', text: '' })

  const address =
    settings?.address ||
    'خیابان امیری، خیابان شهریار (پرویزی سابق)، ساختمان آفرینش، روبه روی داروخانه ظرافت فرد، طبقه دوم'
  const phone = settings?.phone || '0916-635-3599'
  const phoneHref = settings?.phoneHref || '09166353599'
  const workingHours = settings?.workingHours || 'شنبه تا پنجشنبه: ۱۵:۰۰ الی ۲۰:۰۰'
  const mapUrl =
    settings?.googleMapsEmbedUrl ||
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3434.3312!2d48.287192!3d30.3335186!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzDCsDIwJzAwLjciTiA0OMKwMTcnMTMuOSJF!5e0!3m2!1sfa!2sir!4v1700000000000'

  // Only include CMS-backed services for the relationship field
  const cmsServices = services.filter((s) => Boolean(s.fromCms))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    setFeedback({ type: '', text: '' })

    try {
      const payloadBody = {
        fullName: formData.fullName.trim(),
        phone: formData.phone.trim(),
        message: formData.message.trim(),
      }
      if (formData.service) {
        const numericId = Number(formData.service)
        payloadBody.service = Number.isNaN(numericId) ? formData.service : numericId
      }

      const res = await fetch('/api/consultations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payloadBody),
      })

      if (!res.ok) {
        throw new Error('خطا در ارسال درخواست')
      }

      setFeedback({
        type: 'success',
        text: 'درخواست مشاوره شما با موفقیت ثبت شد. کارشناسان مطب در اسرع وقت با شما تماس خواهند گرفت.',
      })
      setFormData({ fullName: '', phone: '', service: '', message: '' })
    } catch {
      setFeedback({
        type: 'error',
        text: 'ارسال درخواست با خطا مواجه شد. لطفاً با شماره مطب تماس بگیرید یا مجدداً تلاش کنید.',
      })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-10 sm:py-14 space-y-8">
      <div className="text-center mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-clinic-coffee-dark mb-2">
          تماس با ما
        </h1>
        <p className="text-xs sm:text-sm text-clinic-coffee-light max-w-md mx-auto">
          برای مشاوره و رزرو نوبت در مطب، از اطلاعات زیر استفاده کنید یا فرم درخواست مشاوره را تکمیل نمایید.
        </p>
      </div>

      {/* کارت اطلاعات تماس و نقشه */}
      <div
        ref={containerRef}
        className="bg-clinic-cream-hover/40 border border-clinic-border/40 rounded-3xl p-6 sm:p-10 shadow-clinic-card backdrop-blur-sm transition-all duration-700 ease-out"
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
          <div
            style={{ transitionDelay: '100ms' }}
            className={`md:col-span-5 flex flex-col justify-between space-y-4 text-xs sm:text-sm text-clinic-coffee-light bg-white p-5 rounded-2xl border border-clinic-border/40 shadow-clinic-card hover:shadow-clinic-card-hover transition-all duration-500 ease-out ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <div className="space-y-4">
              <div className="flex items-start gap-2.5">
                <span className="text-base">📍</span>
                <div>
                  <strong className="block text-clinic-coffee-dark font-semibold mb-0.5">
                    آدرس:
                  </strong>
                  <span>{address}</span>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <span className="text-base">📞</span>
                <div>
                  <strong className="block text-clinic-coffee-dark font-semibold mb-0.5">
                    تلفن:
                  </strong>
                  <a
                    href={`tel:${phoneHref}`}
                    dir="ltr"
                    className="hover:text-clinic-coffee-dark transition-colors font-mono inline-block"
                  >
                    {phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <span className="text-base">🕒</span>
                <div>
                  <strong className="block text-clinic-coffee-dark font-semibold mb-0.5">
                    ساعات کاری:
                  </strong>
                  <span>{workingHours}</span>
                </div>
              </div>
            </div>
          </div>

          <div
            style={{ transitionDelay: '250ms' }}
            className={`md:col-span-7 min-h-[220px] rounded-2xl overflow-hidden border border-clinic-border/40 shadow-clinic-card hover:shadow-clinic-card-hover transition-all duration-500 ease-out ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <iframe
              title="آدرس دقیق مطب در گوگل مپ"
              src={mapUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full min-h-[220px] grayscale contrast-125 opacity-90 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
            ></iframe>
          </div>
        </div>
      </div>

      {/* فرم ثبت درخواست مشاوره (متصل به Payload CMS) */}
      <div className="bg-clinic-cream-hover/40 border border-clinic-border/40 rounded-3xl p-6 sm:p-10 shadow-clinic-card backdrop-blur-sm">
        <div className="mb-6 text-right">
          <h2 className="text-lg sm:text-xl font-bold text-clinic-coffee-dark mb-1">
            درخواست مشاوره رایگان
          </h2>
          <p className="text-xs sm:text-sm text-clinic-coffee-light">
            مشخصات خود را وارد کنید تا در اولین فرصت جهت مشاوره با شما تماس بگیریم.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs sm:text-sm font-medium text-clinic-coffee-dark mb-1.5">
                نام و نام خانوادگی *
              </label>
              <input
                type="text"
                required
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                placeholder="مثلاً: سارا محمدی"
                className="w-full rounded-xl border border-clinic-border bg-white px-4 py-2.5 text-sm text-clinic-coffee-dark focus:outline-none focus:border-clinic-coffee-dark"
              />
            </div>

            <div>
              <label className="block text-xs sm:text-sm font-medium text-clinic-coffee-dark mb-1.5">
                شماره تماس *
              </label>
              <input
                type="tel"
                required
                dir="ltr"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="09123456789"
                className="w-full rounded-xl border border-clinic-border bg-white px-4 py-2.5 text-sm text-left font-mono text-clinic-coffee-dark focus:outline-none focus:border-clinic-coffee-dark"
              />
            </div>
          </div>

          {cmsServices.length > 0 && (
            <div>
              <label className="block text-xs sm:text-sm font-medium text-clinic-coffee-dark mb-1.5">
                خدمت مورد نظر
              </label>
              <select
                value={formData.service}
                onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                className="w-full rounded-xl border border-clinic-border bg-white px-4 py-2.5 text-sm text-clinic-coffee-dark focus:outline-none focus:border-clinic-coffee-dark"
              >
                <option value="">انتخاب کنید (اختیاری)</option>
                {cmsServices.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.title}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div>
            <label className="block text-xs sm:text-sm font-medium text-clinic-coffee-dark mb-1.5">
              پیام یا شرح مشکل پوستی
            </label>
            <textarea
              rows={4}
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              placeholder="توضیحات تکمیلی خود را اینجا بنویسید..."
              className="w-full rounded-xl border border-clinic-border bg-white px-4 py-2.5 text-sm text-clinic-coffee-dark focus:outline-none focus:border-clinic-coffee-dark"
            />
          </div>

          {feedback.text && (
            <div
              className={`rounded-xl px-4 py-3 text-xs sm:text-sm font-medium ${
                feedback.type === 'success'
                  ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                  : 'bg-red-50 text-red-800 border border-red-200'
              }`}
            >
              {feedback.text}
            </div>
          )}

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={submitting}
              className="px-6 py-2.5 rounded-xl bg-clinic-coffee-dark hover:bg-clinic-coffee-deep text-clinic-cream-light text-sm font-semibold transition-all shadow-md disabled:opacity-60"
            >
              {submitting ? 'در حال ارسال...' : 'ثبت درخواست مشاوره'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

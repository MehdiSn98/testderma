import ContactContent from '@/components/contact/ContactContent'
import { getServices, getSiteSettings } from '@/lib/payload'

export const metadata = {
  title: 'تماس با ما | مطب تخصصی پوست و مو',
  description: 'آدرس، شماره تماس، ساعات کاری و فرم درخواست مشاوره مطب تخصصی پوست و مو.',
}

export default async function ContactPage() {
  const [settings, services] = await Promise.all([getSiteSettings(), getServices()])

  return <ContactContent settings={settings} services={services} />
}

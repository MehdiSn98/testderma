import ContactContent from '@/components/contact/ContactContent'
import { getServices, getSiteSettings } from '@/lib/payload'

export const metadata = {
  title: 'تماس با ما و آدرس مطب در آبادان | متخصص پوست و مو',
  description: 'آدرس مطب در آبادان، شماره تماس، ساعات کاری و فرم درخواست مشاوره متخصص پوست و مو.',
}

export default async function ContactPage() {
  const [settings, services] = await Promise.all([getSiteSettings(), getServices()])

  return <ContactContent settings={settings} services={services} />
}

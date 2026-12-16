import type { GlobalConfig } from 'payload'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'تنظیمات سایت و مطب',
  admin: {
    group: 'تنظیمات و صفحات',
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'هویت و برندینگ',
          fields: [
            {
              name: 'theme',
              type: 'select',
              label: 'تم و پالت رنگی سایت',
              options: [
                { label: 'کرم و قهوه‌ای کلاسیک (پالت اصلی)', value: 'cream-coffee' },
                { label: 'سفید صدفی و سرمه‌ای سلطنتی (پالت کارت ویزیت)', value: 'pearl-navy' },
                { label: 'سبز زمردی و سفید نعنایی (پالت پزشکی مدرن)', value: 'emerald-mint' },
                { label: 'صورتی رز و مرواریدی (پالت زیبایی)', value: 'blush-rose' },
              ],
              defaultValue: 'cream-coffee',
              required: true,
              admin: {
                hidden: true,
              },
            },
            {
              name: 'clinicName',
              type: 'text',
              label: 'عنوان اصلی مطب / پزشک',
              defaultValue: 'دکتر متخصص پوست و مو',
              required: true,
            },
            {
              name: 'clinicSubtitle',
              type: 'text',
              label: 'زیرعنوان هدر',
              defaultValue: 'مطب تخصصی زیبایی و لیزر',
            },
            {
              name: 'footerTitle',
              type: 'text',
              label: 'عنوان فوتر',
              defaultValue: 'مطب تخصصی پوست و مو',
            },
            {
              name: 'footerDescription',
              type: 'textarea',
              label: 'توضیحات کوتاه فوتر',
              defaultValue:
                'ارائه جدیدترین خدمات درمانی و زیبایی پوست، مو و لیزر با بهره‌گیری از پیشرفته‌ترین تجهیزات روز دنیا و کادر مجرب.',
            },
            {
              name: 'copyrightText',
              type: 'text',
              label: 'متن کپی‌رایت فوتر',
              defaultValue:
                'تمامی حقوق مادی و معنوی این وب‌سایت متعلق به مطب تخصصی پوست و مو می‌باشد.',
            },
          ],
        },
        {
          label: 'نوبت‌دهی و تماس',
          fields: [
            {
              name: 'nobatUrl',
              type: 'text',
              label: 'لینک سامانه نوبت‌دهی اینترنتی',
              defaultValue:
                'https://nobat.ir/doctor/%D8%AF%DA%A9%D8%AA%D8%B1-%D8%B5%D8%AF%DB%8C%D9%82%D9%87-%D8%B3%D9%86%D8%A7%D9%86-%D8%B2%D8%A7%D8%AF%D9%87-%D8%A2%D8%A8%D8%A7%D8%AF%D8%A7%D9%86/dr-34922/',
            },
            {
              name: 'nobatButtonText',
              type: 'text',
              label: 'متن دکمه نوبت‌دهی',
              defaultValue: 'ثبت نوبت اینترنتی',
            },
            {
              name: 'phone',
              type: 'text',
              label: 'شماره تماس مطب (نمایشی)',
              defaultValue: '0916-635-3599',
            },
            {
              name: 'phoneHref',
              type: 'text',
              label: 'شماره تماس بدون خط تیره (برای لینک تماس)',
              defaultValue: '09166353599',
            },
            {
              name: 'address',
              type: 'textarea',
              label: 'آدرس کامل مطب',
              defaultValue:
                'خیابان امیری، خیابان شهریار (پرویزی سابق)، ساختمان آفرینش، روبه روی داروخانه ظرافت فرد، طبقه دوم',
            },
            {
              name: 'workingHours',
              type: 'text',
              label: 'ساعات کاری مطب',
              defaultValue: 'شنبه تا پنجشنبه: ۱۵:۰۰ الی ۲۰:۰۰',
            },
            {
              name: 'googleMapsEmbedUrl',
              type: 'text',
              label: 'لینک Embed گوگل مپ',
              defaultValue:
                'https://maps.google.com/maps?q=30.333715024,48.287860422&hl=fa&z=17&output=embed',
            },
          ],
        },
        {
          label: 'شبکه‌های اجتماعی',
          fields: [
            {
              name: 'instagramUrl',
              type: 'text',
              label: 'لینک اینستاگرام',
              defaultValue: 'https://instagram.com',
            },
            {
              name: 'whatsappUrl',
              type: 'text',
              label: 'لینک واتس‌اپ',
              defaultValue: 'https://wa.me/989120000000',
            },
            {
              name: 'telegramUrl',
              type: 'text',
              label: 'لینک تلگرام',
              defaultValue: 'https://t.me',
            },
          ],
        },
        {
          label: 'تصاویر و رسانه سایت',
          fields: [
            {
              name: 'defaultServiceImage',
              type: 'upload',
              relationTo: 'media',
              label: 'تصویر پیش‌فرض خدمات',
            },
            {
              name: 'defaultArticleImage',
              type: 'upload',
              relationTo: 'media',
              label: 'تصویر پیش‌فرض مقالات وبلاگ',
            },
            {
              name: 'loaderPosterImage',
              type: 'upload',
              relationTo: 'media',
              label: 'تصویر جایگزین لوگو در لودینگ',
            },
          ],
        },
      ],
    },
  ],
}

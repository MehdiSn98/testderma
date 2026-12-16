import type { GlobalConfig } from 'payload'

export const HomePage: GlobalConfig = {
  slug: 'home-page',
  label: 'محتوای صفحه اصلی',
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
          label: 'ویژگی‌های کلینیک',
          fields: [
            {
              name: 'features',
              type: 'array',
              label: 'کارت‌های ویژگی کلینیک',
              labels: {
                singular: 'ویژگی',
                plural: 'ویژگی‌ها',
              },
              fields: [
                {
                  name: 'icon',
                  type: 'text',
                  label: 'آیکون (ایموجی)',
                  required: true,
                  defaultValue: '✨',
                },
                {
                  name: 'title',
                  type: 'text',
                  label: 'عنوان ویژگی',
                  required: true,
                },
                {
                  name: 'description',
                  type: 'textarea',
                  label: 'توضیح کوتاه',
                  required: true,
                },
              ],
            },
          ],
        },
        {
          label: 'بنر تماس و نوبت‌دهی (CTA)',
          fields: [
            {
              name: 'ctaBadge',
              type: 'text',
              label: 'برچسب بالای بنر',
              defaultValue: 'مشاوره و نوبت‌دهی',
            },
            {
              name: 'ctaTitle',
              type: 'text',
              label: 'عنوان اصلی بنر',
              defaultValue: 'جهت دریافت نوبت و مشاوره تماس بگیرید',
            },
            {
              name: 'ctaSubtitle',
              type: 'text',
              label: 'زیرعنوان (ساعات پاسخگویی)',
              defaultValue: 'شنبه تا پنجشنبه، ۱۵:۰۰ الی ۲۰:۰۰',
            },
          ],
        },
        {
          label: 'درباره پزشک متخصص',
          fields: [
            {
              name: 'aboutBadge',
              type: 'text',
              label: 'برچسب بخش معرفی',
              defaultValue: 'آشنایی با پزشک',
            },
            {
              name: 'doctorBadge',
              type: 'text',
              label: 'برچسب روی تصویر پزشک',
              defaultValue: 'متخصص پوست و مو',
            },
            {
              name: 'aboutTitle',
              type: 'text',
              label: 'عنوان بخش درباره پزشک',
              defaultValue: 'درباره پزشک متخصص',
            },
            {
              name: 'aboutBio',
              type: 'textarea',
              label: 'متن بیوگرافی پزشک',
              defaultValue:
                'دارای بورد تخصصی پوست، مو، زیبایی و لیزر با سال‌ها تجربه در درمان بیماری‌های پوستی و اجرای متدهای نوین جوانسازی. هدف ما ارائه خدمات تشخیصی و درمانی مبتنی بر مدرن‌ترین استانداردهای پزشکی روز دنیا، در محیطی کاملاً ایمن، استریل و آرام برای شما عزیزان است.',
            },
            {
              name: 'doctorImage',
              type: 'upload',
              relationTo: 'media',
              label: 'تصویر پزشک (اختیاری)',
            },
            {
              name: 'stats',
              type: 'array',
              label: 'آمار و افتخارات',
              labels: {
                singular: 'آمار',
                plural: 'آمارها',
              },
              maxRows: 4,
              fields: [
                {
                  name: 'value',
                  type: 'text',
                  label: 'مقدار (مثلاً: +۱۰)',
                  required: true,
                },
                {
                  name: 'label',
                  type: 'text',
                  label: 'عنوان (مثلاً: سال تجربه)',
                  required: true,
                },
              ],
            },
          ],
        },
      ],
    },
  ],
}

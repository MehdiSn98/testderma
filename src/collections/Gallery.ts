import type { CollectionConfig } from 'payload'

export const Gallery: CollectionConfig = {
  slug: 'gallery',
  labels: {
    singular: 'نمونه‌کار',
    plural: 'گالری قبل و بعد',
  },
  admin: {
    hidden: true,
    useAsTitle: 'title',
    defaultColumns: ['title', 'doctor', 'service', 'isBeforeAfter', 'date'],
    group: 'مدیریت محتوا',
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      label: 'عنوان نمونه‌کار',
      required: true,
      admin: {
        placeholder: 'مثلاً: تزریق ژل لب و اصلاح فرم',
      },
    },
    {
      name: 'doctor',
      type: 'text',
      label: 'پزشک معالج',
      defaultValue: 'دکتر متخصص پوست و مو',
    },
    {
      name: 'service',
      type: 'relationship',
      relationTo: 'services',
      label: 'مربوط به کدام خدمت است؟',
    },
    {
      name: 'isBeforeAfter',
      type: 'checkbox',
      label: 'دارای مقایسه قبل و بعد',
      defaultValue: true,
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'date',
      type: 'date',
      label: 'تاریخ انجام درمان',
      admin: {
        position: 'sidebar',
        date: {
          pickerAppearance: 'dayOnly',
        },
      },
    },
    {
      name: 'beforeImage',
      type: 'upload',
      relationTo: 'media',
      label: 'تصویر قبل از درمان',
      admin: {
        condition: (_, siblingData) => Boolean(siblingData?.isBeforeAfter),
      },
    },
    {
      name: 'afterImage',
      type: 'upload',
      relationTo: 'media',
      label: 'تصویر اصلی / بعد از درمان',
      required: true,
    },
    {
      name: 'description',
      type: 'textarea',
      label: 'توضیحات تکمیلی درمان (تعداد جلسات، نوع مواد و...)',
    },
  ],
}

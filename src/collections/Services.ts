import type { CollectionConfig } from 'payload'

export const Services: CollectionConfig = {
  slug: 'services',
  labels: {
    singular: 'خدمت',
    plural: 'خدمات کلینیک',
  },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'badge', 'showInHero', 'order', 'slug'],
    group: 'مدیریت محتوا',
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      label: 'عنوان خدمت',
      required: true,
      admin: {
        placeholder: 'مثلاً: تزریق تخصصی بوتاکس و فیلر',
      },
    },
    {
      name: 'slug',
      type: 'text',
      label: 'اسلاگ انگلیسی (URL)',
      required: true,
      unique: true,
      admin: {
        placeholder: 'مثلاً: botox-filler',
        description: 'برای لینک‌دهی مستقیم و پرش صفحه (Anchor) استفاده می‌شود.',
      },
    },
    {
      name: 'badge',
      type: 'text',
      label: 'برچسب دسته‌بندی',
      required: true,
      defaultValue: 'خدمات کلینیک',
      admin: {
        placeholder: 'مثلاً: زیبایی، لیزر، درمانی',
      },
    },
    {
      name: 'description',
      type: 'textarea',
      label: 'توضیح کوتاه (نمایش در کارت‌های اصلی و اسلایدر هیرو)',
      required: true,
    },
    {
      name: 'fullDetails',
      type: 'textarea',
      label: 'توضیحات کامل و تکمیلی (نمایش در صفحه خدمات)',
      admin: {
        description: 'هر خط جدید به‌صورت جداگانه در باکس جزئیات خدمت نمایش داده می‌شود.',
      },
    },
    {
      name: 'aftercare',
      type: 'textarea',
      label: 'مراقبت‌های بعد از درمان',
      admin: {
        description: 'نکات مراقبتی پس از انجام درمان برای اطلاع بیمار.',
      },
    },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      label: 'تصویر اصلی خدمت',
      required: true,
    },
    {
      name: 'gallery',
      type: 'array',
      label: 'تصاویر اضافی خدمت (اسلایدر کارت خدمت)',
      labels: {
        singular: 'تصویر',
        plural: 'تصاویر',
      },
      fields: [
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          label: 'تصویر',
          required: true,
        },
      ],
    },
    {
      name: 'showInHero',
      type: 'checkbox',
      label: 'نمایش در اسلایدر صفحه اصلی',
      defaultValue: true,
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'order',
      type: 'number',
      label: 'ترتیب نمایش',
      defaultValue: 1,
      admin: {
        position: 'sidebar',
        description: 'عدد کوچکتر در اولویت بالاتری نمایش داده می‌شود.',
      },
    },
  ],
}

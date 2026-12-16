import type { CollectionConfig } from 'payload'

export const Posts: CollectionConfig = {
  slug: 'posts',
  labels: {
    singular: 'مطلب وبلاگ',
    plural: 'وبلاگ و مقالات',
  },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'category', 'publishedDate', 'status'],
    group: 'مدیریت محتوا',
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      label: 'عنوان مقاله یا آموزش',
      required: true,
    },
    {
      name: 'slug',
      type: 'text',
      label: 'اسلاگ انگلیسی (URL)',
      required: true,
      unique: true,
      admin: {
        placeholder: 'مثلاً: botox-care-tips',
      },
    },
    {
      name: 'excerpt',
      type: 'textarea',
      label: 'خلاصه کوتاه مقاله',
      required: true,
      admin: {
        description: 'در لیست مقالات و متای سئو نمایش داده می‌شود.',
      },
    },
    {
      name: 'coverImage',
      type: 'upload',
      relationTo: 'media',
      label: 'تصویر کاور / بندانگشتی',
    },
    {
      name: 'videoUrl',
      type: 'text',
      label: 'لینک امبد ویدیو (آپارات یا یوتیوب)',
      admin: {
        hidden: true,
        placeholder: 'https://www.aparat.com/video/video/embed/...',
        condition: (_, siblingData) => siblingData?.type === 'video',
      },
    },
    {
      name: 'content',
      type: 'richText',
      label: 'متن کامل مقاله',
      required: true,
    },
    {
      name: 'type',
      type: 'select',
      label: 'نوع محتوا',
      options: [
        { label: 'مقاله متنی', value: 'article' },
        { label: 'آموزش ویدیویی', value: 'video' },
      ],
      defaultValue: 'article',
      required: true,
      admin: {
        hidden: true,
        position: 'sidebar',
      },
    },
    {
      name: 'category',
      type: 'select',
      label: 'دسته‌بندی',
      options: [
        { label: 'آموزش پوستی', value: 'education' },
        { label: 'اخبار و مقالات', value: 'news' },
        { label: 'مراقبت‌های زیبایی', value: 'care' },
      ],
      defaultValue: 'education',
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'publishedDate',
      type: 'text',
      label: 'تاریخ انتشار (شمسی)',
      admin: {
        placeholder: 'مثلاً: ۲۲ مرداد ۱۴۰۵',
        position: 'sidebar',
      },
    },
    {
      name: 'status',
      type: 'select',
      label: 'وضعیت انتشار',
      options: [
        { label: 'منتشر شده', value: 'published' },
        { label: 'پیش‌نویس', value: 'draft' },
      ],
      defaultValue: 'published',
      required: true,
      admin: {
        position: 'sidebar',
      },
    },
  ],
}

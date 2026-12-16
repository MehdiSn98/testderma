import type { CollectionConfig } from 'payload'

export const Users: CollectionConfig = {
  slug: 'users',
  labels: {
    singular: 'کاربر',
    plural: 'مدیران و کاربران',
  },
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'email', 'role'],
    group: 'رسانه و کاربران',
  },
  auth: true,
  fields: [
    {
      name: 'name',
      type: 'text',
      label: 'نام و نام خانوادگی',
      defaultValue: 'مدیر کلینیک',
    },
    {
      name: 'role',
      type: 'select',
      label: 'نقش کاربری',
      options: [
        { label: 'مدیر کل', value: 'admin' },
        { label: 'ویرایشگر محتوا', value: 'editor' },
      ],
      defaultValue: 'admin',
      admin: {
        position: 'sidebar',
      },
    },
  ],
}

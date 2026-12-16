import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { vercelBlobStorage } from '@payloadcms/storage-vercel-blob'
import { fa } from '@payloadcms/translations/languages/fa'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'

import { Services } from './collections/Services'
import { Posts } from './collections/Posts'
import { Gallery } from './collections/Gallery'
import { Consultations } from './collections/Consultations'
import { Users } from './collections/Users'
import { Media } from './collections/Media'
import { SiteSettings } from './globals/SiteSettings'
import { HomePage } from './globals/HomePage'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  i18n: {
    supportedLanguages: { fa },
    fallbackLanguage: 'fa',
  },
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
    meta: {
      titleSuffix: ' | پنل مدیریت کلینیک پوست و مو',
    },
    components: {
      graphics: {
        Logo: '@/components/payload/AdminLogo',
        Icon: '@/components/payload/AdminIcon',
      },
      beforeNavLinks: ['@/components/payload/AdminNavBanner'],
    },
  },
  collections: [Services, Posts, Gallery, Consultations, Media, Users],
  globals: [HomePage, SiteSettings],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: postgresAdapter({
    pool: {
      connectionString: (process.env.DATABASE_URL || process.env.POSTGRES_URL || '').replace(
        /([?&]sslmode=)(?:prefer|require|verify-ca)\b/i,
        '$1verify-full',
      ),
    },
  }),
  sharp,
  plugins: [
    vercelBlobStorage({
      enabled: Boolean(process.env.BLOB_READ_WRITE_TOKEN),
      collections: {
        media: true,
      },
      token: process.env.BLOB_READ_WRITE_TOKEN || '',
    }),
  ],
})

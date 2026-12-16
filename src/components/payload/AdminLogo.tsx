import React from 'react'

export default function AdminLogo() {
  return (
    <div
      dir="rtl"
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '8px',
        textAlign: 'center',
        fontFamily: 'YekanBakh, sans-serif',
      }}
    >
      <div
        style={{
          width: '56px',
          height: '56px',
          borderRadius: '16px',
          background: 'linear-gradient(135deg, #3b271a 0%, #6b4a32 100%)',
          color: '#faf6f0',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '28px',
          boxShadow: '0 8px 20px rgba(59, 39, 26, 0.25)',
          border: '1px solid rgba(216, 181, 138, 0.45)',
        }}
      >
        🩺
      </div>
      <div style={{ fontSize: '20px', fontWeight: 700, color: 'var(--theme-text)' }}>
        پنل مدیریت کلینیک پوست و مو
      </div>
      <div style={{ fontSize: '12px', opacity: 0.7 }}>
        مدیریت خدمات، وبلاگ و مقالات، رزومه پزشک و درخواست‌های مشاوره
      </div>
    </div>
  )
}

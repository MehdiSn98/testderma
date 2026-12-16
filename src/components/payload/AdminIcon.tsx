import React from 'react'

export default function AdminIcon() {
  return (
    <span
      title="پنل مدیریت کلینیک پوست و مو"
      style={{
        width: '26px',
        height: '26px',
        borderRadius: '8px',
        background: '#faf6f0',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        flexShrink: 0,
        border: '1px solid rgba(216, 181, 138, 0.7)',
        boxShadow: '0 2px 6px rgba(59, 39, 26, 0.15)',
      }}
    >
      <img
        src="/images/logo-open.webp"
        alt="کلینیک پوست و مو"
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          display: 'block',
        }}
      />
    </span>
  )
}

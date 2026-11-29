import React from 'react'

// 统一线性图标：24x24 viewBox，stroke=currentColor（随文字颜色变化），无填充
const S = ({ children, size = 20 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {children}
  </svg>
)

// 每个组件类型的单线条图标
const PATHS = {
  heading: <><path d="M5 6h14" /><path d="M9 6v12" /><path d="M15 6v12" /><path d="M5 18h14" /></>,
  paragraph: <><path d="M5 6h14M5 10h14M5 14h14M5 18h9" /></>,
  centered: <><path d="M6 6h12M8 10h8M5 14h14M9 18h6" /></>,
  colored: <><path d="M6 18l5-12 5 12" /><path d="M8 14h6" /><path d="M4 21h16" /></>,
  spoiler: <><path d="M2 12s3.6-6 10-6 10 6 10 6-3.6 6-10 6-10-6-10-6z" /><circle cx="12" cy="12" r="2.4" /><path d="M3 3l18 18" /></>,
  quote: <><path d="M9 7H5a2 2 0 00-2 2v3h5v5H3" /><path d="M20 7h-4a2 2 0 00-2 2v3h5v5h-5" /></>,
  divider: <><path d="M3 12h18" /><circle cx="6" cy="12" r="1" /><circle cx="18" cy="12" r="1" /></>,
  box: <><rect x="4" y="4" width="16" height="16" rx="2" /><path d="M4 9h16" /></>,
  envelope: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></>,
  sticky: <><path d="M5 4h9l5 5v11H5z" /><path d="M14 4v5h5" /><path d="M8 13h8M8 17h6" /></>,
  chat: <><path d="M4 5h16v11H9l-5 4z" /><path d="M8 10h8M8 13h5" /></>,
  galgame: <><rect x="3" y="8" width="18" height="10" rx="4" /><path d="M8 11v4M6 13h4" /><circle cx="16" cy="12" r="1" /><circle cx="18.5" cy="14.5" r="1" /></>,
  moments: <><rect x="4" y="3" width="16" height="18" rx="3" /><circle cx="12" cy="11" r="3" /><path d="M9 17h6" /></>,
  forum: <><rect x="4" y="3" width="16" height="18" rx="2" /><path d="M8 8h8M8 12h8M8 16h5" /></>,
  printer: <><path d="M6 9V4h12v5" /><rect x="4" y="9" width="16" height="7" rx="1" /><path d="M8 14h8v6H8z" /></>,
  newspaper: <><rect x="3" y="4" width="18" height="16" rx="1" /><path d="M3 9h18" /><path d="M7 12h5M7 15h5M15 12h3M15 15h3" /></>,
  image: <><rect x="3" y="4" width="18" height="16" rx="2" /><circle cx="8.5" cy="9" r="1.5" /><path d="M4 18l5-5 4 4 3-3 4 4" /></>,
  music: <><path d="M9 18V5l11-2v13" /><circle cx="6" cy="18" r="3" /><circle cx="17" cy="16" r="3" /></>,
  xmas: <><path d="M12 3l4 6h-2.5l3.5 5h-3l2.5 4H7.5l2.5-4h-3l3.5-5H8z" /><path d="M12 18v3" /><path d="M10 21h4" /></>,
}

export default function ComponentIcon({ type, size = 20 }) {
  return <S size={size}>{PATHS[type] || PATHS.box}</S>
}

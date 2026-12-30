const commonProps = {
  width: 30,
  height: 30,
  viewBox: '0 0 30 30',
  fill: 'none',
  xmlns: 'http://www.w3.org/2000/svg',
}

export default function BrandIcon({ type }) {
  switch (type) {
    case 'figma':
      return (
        <svg {...commonProps} viewBox="0 0 24 24" aria-hidden="true">
          <rect x="5" y="2" width="7" height="7" rx="3.5" fill="#F24E1E" />
          <rect x="12" y="2" width="7" height="7" rx="3.5" fill="#FF7262" />
          <rect x="5" y="9" width="7" height="7" rx="3.5" fill="#A259FF" />
          <circle cx="15.5" cy="12.5" r="3.5" fill="#1ABCFE" />
          <rect x="5" y="16" width="7" height="7" rx="3.5" fill="#0ACF83" />
        </svg>
      )
    case 'react':
      return (
        <svg {...commonProps} viewBox="0 0 32 32" aria-hidden="true">
          <circle cx="16" cy="16" r="2.4" fill="#61DAFB" />
          <ellipse cx="16" cy="16" rx="11" ry="4.5" stroke="#61DAFB" strokeWidth="1.8" />
          <ellipse cx="16" cy="16" rx="11" ry="4.5" transform="rotate(60 16 16)" stroke="#61DAFB" strokeWidth="1.8" />
          <ellipse cx="16" cy="16" rx="11" ry="4.5" transform="rotate(120 16 16)" stroke="#61DAFB" strokeWidth="1.8" />
        </svg>
      )
    case 'javascript':
      return (
        <svg {...commonProps} viewBox="0 0 24 24" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="4" fill="#F7DF1E" />
          <path d="M10.3 16.9c.4.7 1 1.2 2 1.2.8 0 1.4-.4 1.4-1 0-.7-.5-.9-1.6-1.4l-.6-.3c-1.6-.7-2.6-1.6-2.6-3.4 0-1.7 1.3-3 3.3-3 1.4 0 2.5.5 3.2 1.8l-1.8 1.1c-.4-.7-.8-.9-1.4-.9s-1 .3-1 .8c0 .6.4.8 1.4 1.2l.6.3c1.9.8 2.9 1.6 2.9 3.6 0 2.1-1.6 3.2-3.8 3.2-2.1 0-3.4-1-4.1-2.3l1.9-1.1Zm-4.7.2c.4.6.8 1 1.5 1 .7 0 1.1-.3 1.1-1.3V9h2.4v7.8c0 2.4-1.4 3.5-3.5 3.5-1.9 0-3-.9-3.6-2Z" fill="#111111" />
        </svg>
      )
    case 'html5':
      return (
        <svg {...commonProps} viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4.5 3h15L18 20.5 12 22 6 20.5 4.5 3Z" fill="#E34F26" />
          <path d="M12 4.7v15.5l4.8-1.3 1.1-14.2H12Z" fill="#EF652A" />
          <path d="M8 7.3h8.1l-.2 2H10l.2 2.2h5.5l-.6 5.7-3.1.9-3.1-.9-.2-2.5h2l.1 1 1.2.4 1.3-.4.2-2.2H8.4L8 7.3Z" fill="#ffffff" />
        </svg>
      )
    case 'css3':
      return (
        <svg {...commonProps} viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4.5 3h15L18 20.5 12 22 6 20.5 4.5 3Z" fill="#1572B6" />
          <path d="M12 4.7v15.5l4.8-1.3 1.1-14.2H12Z" fill="#33A9DC" />
          <path d="M8 7.3h8l-.2 2H10l.1 2.2h5.5l-.5 5.7-3.1.9-3.1-.9-.2-2.4h2l.1 1 1.2.4 1.3-.4.2-2.2H8.3L8 7.3Z" fill="#ffffff" />
        </svg>
      )
    case 'nodejs':
      return (
        <svg {...commonProps} viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 1.7 20.2 6v12L12 22.3 3.8 18V6L12 1.7Z" fill="#539E43" />
          <path d="M12 4.2 17.9 7.6v8.8L12 19.8 6.1 16.4V7.6L12 4.2Z" fill="#6CC24A" />
          <path d="M10 8.5v7h1.5v-3.3c0-1 .4-1.6 1.3-1.6.8 0 1.2.5 1.2 1.4v3.5H15v-3.9c0-1.9-1-2.8-2.6-2.8-.9 0-1.5.3-1.9 1V8.5H10Z" fill="#ffffff" />
        </svg>
      )
    case 'git':
      return (
        <svg {...commonProps} viewBox="0 0 24 24" aria-hidden="true">
          <path d="M22 11.5 12.5 2a1.7 1.7 0 0 0-2.4 0L8.2 3.9l2.4 2.4a2 2 0 0 1 2.6 2.6l2.4 2.4a2 2 0 1 1-1 1l-2.2-2.2v5.7a2 2 0 1 1-1.3 0V10a2 2 0 0 1-1.1-2.6L7.6 5 2 10.7a1.7 1.7 0 0 0 0 2.4l9.5 9.5a1.7 1.7 0 0 0 2.4 0l8-8a1.7 1.7 0 0 0 0-2.4Z" fill="#F1502F" />
        </svg>
      )
    case 'api':
      return (
        <svg {...commonProps} viewBox="0 0 24 24" aria-hidden="true">
          <path d="M8.5 6.5 4 12l4.5 5.5" stroke="#DE4C4C" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M15.5 6.5 20 12l-4.5 5.5" stroke="#DE4C4C" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M12 5 10 19" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      )
    default:
      return <span aria-hidden="true">•</span>
  }
}

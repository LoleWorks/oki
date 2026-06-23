export default function CloudDivider({ fill, fillTo, bgColor = 'transparent', flip = false, height = 72 }) {
  const gradientId = fillTo ? 'cloudGrad' + Math.random().toString(36).slice(2, 7) : null
  return (
    <div style={{ lineHeight: 0, background: bgColor, marginBottom: -1 }}>
      <svg
        viewBox="0 0 1440 72"
        preserveAspectRatio="none"
        style={{ width: '100%', height, display: 'block', transform: flip ? 'scaleY(-1)' : 'none' }}
      >
        {fillTo && (
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={fill} />
              <stop offset="100%" stopColor={fillTo} />
            </linearGradient>
          </defs>
        )}
        <path
          d="M0,36 C90,6 170,60 280,36 C370,16 460,62 580,40 C680,22 760,62 880,40 C980,20 1070,62 1180,40 C1270,22 1360,58 1440,36 L1440,72 L0,72 Z"
          fill={fillTo ? `url(#${gradientId})` : fill}
        />
      </svg>
    </div>
  )
}

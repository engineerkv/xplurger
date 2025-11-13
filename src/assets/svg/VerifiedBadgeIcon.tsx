interface IconProps {
  width?: number | string
  height?: number | string
  className?: string
}

const VerifiedBadgeIcon = ({ width = 12, height = 12, className }: IconProps) => {
  return (
    <svg width={width} height={height} viewBox="0 0 12 12" fill="none" className={className}>
      <circle cx="6" cy="6" r="6" fill="#0095f6" />
      <path
        d="M4 6L5.5 7.5L8 5"
        stroke="white"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export default VerifiedBadgeIcon


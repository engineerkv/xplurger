interface IconProps {
  width?: number | string
  height?: number | string
  className?: string
}

const MuteIcon = ({ width = 24, height = 24, className }: IconProps) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="none"
      stroke="white"
      strokeWidth="2"
      className={className}
    >
      <path d="M11 5L6 9H2v6h4l5 4V5z" />
      <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07" />
      <line x1="2" y1="2" x2="22" y2="22" stroke="white" strokeWidth="2" />
    </svg>
  )
}

export default MuteIcon


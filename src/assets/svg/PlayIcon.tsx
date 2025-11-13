interface IconProps {
  width?: number | string
  height?: number | string
  className?: string
}

const PlayIcon = ({ width = 48, height = 48, className }: IconProps) => {
  return (
    <svg width={width} height={height} viewBox="0 0 24 24" fill="white" className={className}>
      <circle cx="12" cy="12" r="10" fill="rgba(0, 0, 0, 0.5)" />
      <path d="M10 8l6 4-6 4V8z" fill="white" />
    </svg>
  )
}

export default PlayIcon


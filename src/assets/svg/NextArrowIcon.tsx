interface IconProps {
  width?: number | string
  height?: number | string
  className?: string
}

const NextArrowIcon = ({ width = 24, height = 24, className }: IconProps) => {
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
      <path d="M9 18l6-6-6-6" />
    </svg>
  )
}

export default NextArrowIcon

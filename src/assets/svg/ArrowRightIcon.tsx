
interface IconProps {
  width?: number | string
  height?: number | string
  className?: string
}

const ArrowRightIcon = ({ width = 16, height = 16, className }: IconProps) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className={className}
    >
      <polyline points="9 18 15 12 9 6" />
    </svg>
  )
}

export default ArrowRightIcon


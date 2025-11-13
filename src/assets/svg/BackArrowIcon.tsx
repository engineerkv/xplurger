
interface IconProps {
  width?: number | string
  height?: number | string
  className?: string
}

const BackArrowIcon = ({ width = 24, height = 24, className }: IconProps) => {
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
      <polyline points="15 18 9 12 15 6" />
    </svg>
  )
}

export default BackArrowIcon


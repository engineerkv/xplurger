
interface IconProps {
  width?: number | string
  height?: number | string
  className?: string
}

const WalkIcon = ({ width = 14, height = 14, className }: IconProps) => {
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
      <path d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
    </svg>
  )



}
export default WalkIcon



interface IconProps {
  width?: number | string
  height?: number | string
  className?: string
}

const TravelingToIcon = ({ width = 20, height = 20, className }: IconProps) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <circle cx="4" cy="20" r="1.5" />
      <path d="M4 20 Q8 16, 10 12 T14 8 T18 4" />
    </svg>
  )



}
export default TravelingToIcon


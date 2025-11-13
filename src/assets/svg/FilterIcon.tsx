
interface IconProps {
  width?: number | string
  height?: number | string
  className?: string
}

const FilterIcon = ({ width = 18, height = 18, className }: IconProps) => {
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
      <line x1="4" y1="6" x2="20" y2="6" />
      <circle cx="6" cy="6" r="2" />
      <line x1="4" y1="12" x2="20" y2="12" />
      <circle cx="18" cy="12" r="2" />
      <line x1="4" y1="18" x2="20" y2="18" />
      <circle cx="12" cy="18" r="2" />
    </svg>
  )



}
export default FilterIcon


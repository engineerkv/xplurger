
interface IconProps {
  width?: number | string
  height?: number | string
  className?: string
}

const TagPeopleIcon = ({ width = 20, height = 20, className }: IconProps) => {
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
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      <line x1="18" y1="5" x2="22" y2="5" />
      <line x1="20" y1="3" x2="20" y2="7" />
    </svg>
  )



}
export default TagPeopleIcon


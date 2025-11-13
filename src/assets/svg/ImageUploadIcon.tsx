interface IconProps {
  width?: number | string
  height?: number | string
  className?: string
}

const ImageUploadIcon = ({ width = 96, height = 96, className }: IconProps) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      className={className}
    >
      <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
      <circle cx="8.5" cy="8.5" r="1.5" />
      <polyline points="21 15 16 10 5 21" />
      <rect x="12" y="8" width="8" height="8" rx="1" />
      <polygon points="16 10 18 12 20 10" />
    </svg>
  )
}

export default ImageUploadIcon


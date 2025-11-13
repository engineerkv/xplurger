import type { ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { BackArrowIcon, InfoIcon } from '../../../assets/svg'
import './index.css'

interface PageHeaderProps {
  title: string
  action?: ReactNode
  showBack?: boolean
  onBack?: () => void
  showInfo?: boolean
  onInfo?: () => void
}

const PageHeader = ({ title, action, showBack, onBack, showInfo, onInfo }: PageHeaderProps) => {
  const navigate = useNavigate()

  const handleBack = () => {
    if (onBack) {
      onBack()
    } else {
      navigate(-1)
    }
  }

  return (
    <header className="page-header">
      <div className="page-header-left">
        {showBack && (
          <button className="page-header-back" onClick={handleBack} aria-label="Back">
            <BackArrowIcon width={24} height={24} />
          </button>
        )}
        <h1 className="page-header-title">
          {title}
          {showInfo && (
            <button className="page-header-info" onClick={onInfo} aria-label="Info">
              <InfoIcon width={18} height={18} />
            </button>
          )}
        </h1>
      </div>
      {action && <div className="page-header-action">{action}</div>}
    </header>
  )
}

export default PageHeader


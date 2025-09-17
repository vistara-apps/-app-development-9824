import React from 'react'
import { AlertTriangle, Info, X } from 'lucide-react'

interface AlertNotificationProps {
  variant: 'info' | 'warning' | 'error'
  title: string
  message: string
  onDismiss?: () => void
  className?: string
}

const AlertNotification: React.FC<AlertNotificationProps> = ({
  variant,
  title,
  message,
  onDismiss,
  className = ''
}) => {
  const variantStyles = {
    info: 'border-primary bg-primary/10',
    warning: 'border-warning bg-warning/10',
    error: 'border-error bg-error/10'
  }

  const iconStyles = {
    info: 'text-primary',
    warning: 'text-warning',
    error: 'text-error'
  }

  const Icon = variant === 'info' ? Info : AlertTriangle

  return (
    <div className={`
      border rounded-lg p-4 ${variantStyles[variant]} ${className}
    `}>
      <div className="flex items-start">
        <Icon className={`h-5 w-5 mt-0.5 ${iconStyles[variant]}`} />
        <div className="ml-3 flex-1">
          <h3 className="text-sm font-medium text-textPrimary">{title}</h3>
          <p className="text-sm text-textSecondary mt-1">{message}</p>
        </div>
        {onDismiss && (
          <button
            onClick={onDismiss}
            className="ml-3 text-textSecondary hover:text-textPrimary transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  )
}

export default AlertNotification
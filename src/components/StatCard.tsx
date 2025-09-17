import React from 'react'
import { LucideIcon } from 'lucide-react'

interface StatCardProps {
  title: string
  value: string | number
  icon: LucideIcon
  trend?: {
    value: number
    isPositive: boolean
  }
  variant?: 'default' | 'alert'
  className?: string
}

const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  icon: Icon,
  trend,
  variant = 'default',
  className = ''
}) => {
  const isAlert = variant === 'alert'
  
  return (
    <div className={`
      card p-6 ${isAlert ? 'border-warning glow-effect' : ''} ${className}
    `}>
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-textSecondary">{title}</p>
          <p className={`text-2xl font-bold mt-1 ${isAlert ? 'text-warning' : 'text-textPrimary'}`}>
            {value}
          </p>
          {trend && (
            <p className={`text-sm mt-1 ${trend.isPositive ? 'text-success' : 'text-error'}`}>
              {trend.isPositive ? '+' : ''}{trend.value}%
            </p>
          )}
        </div>
        <div className={`
          p-3 rounded-full ${isAlert ? 'bg-warning/20' : 'bg-primary/20'}
        `}>
          <Icon className={`h-6 w-6 ${isAlert ? 'text-warning' : 'text-primary'}`} />
        </div>
      </div>
    </div>
  )
}

export default StatCard
import React, { useState } from 'react'
import StatCard from './StatCard'
import { DollarSign, TrendingDown, Server, Zap, Cloud, HardDrive } from 'lucide-react'

interface CostRecommendation {
  id: string
  category: string
  service: string
  currentCost: number
  potentialSavings: number
  recommendation: string
  impact: 'low' | 'medium' | 'high'
  effort: 'low' | 'medium' | 'high'
}

const CostOptimization: React.FC = () => {
  const [recommendations] = useState<CostRecommendation[]>([
    {
      id: '1',
      category: 'Compute',
      service: 'EC2 Instances',
      currentCost: 2450,
      potentialSavings: 850,
      recommendation: 'Right-size 8 over-provisioned instances and migrate to Reserved Instances',
      impact: 'high',
      effort: 'medium'
    },
    {
      id: '2',
      category: 'Storage',
      service: 'EBS Volumes',
      currentCost: 890,
      potentialSavings: 320,
      recommendation: 'Delete 12 unattached volumes and migrate infrequently accessed data to IA storage',
      impact: 'medium',
      effort: 'low'
    },
    {
      id: '3',
      category: 'Network',
      service: 'Data Transfer',
      currentCost: 650,
      potentialSavings: 195,
      recommendation: 'Optimize CDN usage and implement data compression for API responses',
      impact: 'medium',
      effort: 'medium'
    },
    {
      id: '4',
      category: 'Database',
      service: 'RDS Instances',
      currentCost: 1200,
      potentialSavings: 480,
      recommendation: 'Migrate development databases to smaller instances and enable automated backups cleanup',
      impact: 'high',
      effort: 'low'
    }
  ])

  const totalCurrentCost = recommendations.reduce((sum, r) => sum + r.currentCost, 0)
  const totalPotentialSavings = recommendations.reduce((sum, r) => sum + r.potentialSavings, 0)

  const stats = [
    { 
      title: 'Monthly Cloud Spend', 
      value: `$${totalCurrentCost.toLocaleString()}`, 
      icon: DollarSign 
    },
    { 
      title: 'Potential Monthly Savings', 
      value: `$${totalPotentialSavings.toLocaleString()}`, 
      icon: TrendingDown,
      trend: { value: Math.round((totalPotentialSavings / totalCurrentCost) * 100), isPositive: true }
    },
    { 
      title: 'Optimization Score', 
      value: '73%', 
      icon: Zap,
      trend: { value: 5, isPositive: true }
    },
    { 
      title: 'Resources Analyzed', 
      value: 1247, 
      icon: Server 
    }
  ]

  const getImpactColor = (impact: string) => {
    const colors = {
      low: 'bg-blue-100 text-blue-800',
      medium: 'bg-yellow-100 text-yellow-800',
      high: 'bg-green-100 text-green-800'
    }
    return colors[impact as keyof typeof colors] || colors.low
  }

  const getEffortColor = (effort: string) => {
    const colors = {
      low: 'bg-green-100 text-green-800',
      medium: 'bg-yellow-100 text-yellow-800',
      high: 'bg-red-100 text-red-800'
    }
    return colors[effort as keyof typeof colors] || colors.low
  }

  const getCategoryIcon = (category: string) => {
    const icons = {
      Compute: Server,
      Storage: HardDrive,
      Network: Cloud,
      Database: Server
    }
    return icons[category as keyof typeof icons] || Server
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-textPrimary">Cost Optimization Insights</h2>
          <p className="text-textSecondary mt-1">AI-driven recommendations to reduce cloud spend</p>
        </div>
        <button className="mt-4 sm:mt-0 btn-primary">
          Generate Report
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <StatCard
            key={index}
            title={stat.title}
            value={stat.value}
            icon={stat.icon}
            trend={stat.trend}
          />
        ))}
      </div>

      {/* Cost Breakdown Chart Placeholder */}
      <div className="card p-6">
        <h3 className="text-lg font-semibold text-textPrimary mb-4">Cost Breakdown by Service</h3>
        <div className="space-y-4">
          {[
            { name: 'Compute (EC2)', percentage: 45, cost: 2450, color: 'bg-primary' },
            { name: 'Database (RDS)', percentage: 22, cost: 1200, color: 'bg-accent' },
            { name: 'Storage (EBS/S3)', percentage: 16, cost: 890, color: 'bg-success' },
            { name: 'Network & CDN', percentage: 12, cost: 650, color: 'bg-warning' },
            { name: 'Other Services', percentage: 5, cost: 310, color: 'bg-textSecondary' }
          ].map((item) => (
            <div key={item.name} className="flex items-center justify-between">
              <div className="flex items-center space-x-3 flex-1">
                <div className={`w-4 h-4 rounded ${item.color}`}></div>
                <span className="text-sm text-textPrimary">{item.name}</span>
              </div>
              <div className="flex items-center space-x-4">
                <div className="w-32 bg-surface rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full ${item.color}`}
                    style={{ width: `${item.percentage}%` }}
                  ></div>
                </div>
                <span className="text-sm text-textSecondary w-12 text-right">{item.percentage}%</span>
                <span className="text-sm font-medium text-textPrimary w-20 text-right">
                  ${item.cost.toLocaleString()}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recommendations */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-textPrimary">Cost Optimization Recommendations</h3>
        <div className="space-y-4">
          {recommendations.map((rec) => {
            const Icon = getCategoryIcon(rec.category)
            return (
              <div key={rec.id} className="card p-6">
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between">
                  <div className="flex-1">
                    <div className="flex items-center mb-3">
                      <Icon className="h-5 w-5 text-primary mr-2" />
                      <h4 className="text-md font-medium text-textPrimary">{rec.service}</h4>
                      <span className="ml-2 px-2 py-1 text-xs rounded-full bg-surface text-textSecondary">
                        {rec.category}
                      </span>
                    </div>
                    
                    <p className="text-sm text-textSecondary mb-4">{rec.recommendation}</p>
                    
                    <div className="flex flex-wrap items-center gap-4 text-sm">
                      <div>
                        <span className="text-textSecondary">Current: </span>
                        <span className="font-medium text-textPrimary">${rec.currentCost.toLocaleString()}/mo</span>
                      </div>
                      <div>
                        <span className="text-textSecondary">Savings: </span>
                        <span className="font-medium text-success">${rec.potentialSavings.toLocaleString()}/mo</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className={`px-2 py-1 text-xs rounded ${getImpactColor(rec.impact)}`}>
                          {rec.impact} impact
                        </span>
                        <span className={`px-2 py-1 text-xs rounded ${getEffortColor(rec.effort)}`}>
                          {rec.effort} effort
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex space-x-2 mt-4 lg:mt-0 lg:ml-6">
                    <button className="btn-primary text-sm">
                      Apply Changes
                    </button>
                    <button className="btn-secondary text-sm">
                      Learn More
                    </button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default CostOptimization
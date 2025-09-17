import React, { useState, useEffect } from 'react'
import StatCard from './StatCard'
import AlertNotification from './AlertNotification'
import { Brain, AlertTriangle, Shield, TrendingUp, Clock, Server } from 'lucide-react'

interface PredictedIncident {
  id: string
  service: string
  severity: 'low' | 'medium' | 'high' | 'critical'
  probability: number
  timeToIncident: string
  description: string
  aiExplanation: string
}

const IncidentPrediction: React.FC = () => {
  const [predictions, setPredictions] = useState<PredictedIncident[]>([])
  const [isAnalyzing, setIsAnalyzing] = useState(true)

  useEffect(() => {
    // Simulate AI analysis
    const timer = setTimeout(() => {
      setPredictions([
        {
          id: '1',
          service: 'Payment API',
          severity: 'high',
          probability: 85,
          timeToIncident: '2-4 hours',
          description: 'Memory leak detected in payment processing service',
          aiExplanation: 'Analysis of memory usage patterns over the past 48 hours shows a consistent upward trend. The current growth rate suggests memory exhaustion within 2-4 hours, likely causing service degradation.'
        },
        {
          id: '2',
          service: 'User Database',
          severity: 'medium',
          probability: 72,
          timeToIncident: '6-8 hours',
          description: 'Database connection pool approaching capacity',
          aiExplanation: 'Connection pool utilization has increased by 45% over the past week. Current trend analysis indicates potential connection exhaustion during peak hours.'
        },
        {
          id: '3',
          service: 'CDN Edge Servers',
          severity: 'low',
          probability: 58,
          timeToIncident: '12-24 hours',
          description: 'Increased cache miss rate observed',
          aiExplanation: 'Cache effectiveness has declined due to recent content updates. While not critical, this may lead to increased origin server load.'
        }
      ])
      setIsAnalyzing(false)
    }, 2000)

    return () => clearTimeout(timer)
  }, [])

  const getSeverityColor = (severity: string) => {
    const colors = {
      low: 'text-success border-success',
      medium: 'text-warning border-warning',
      high: 'text-error border-error',
      critical: 'text-error border-error animate-pulse'
    }
    return colors[severity as keyof typeof colors] || colors.low
  }

  const stats = [
    { title: 'Active Predictions', value: predictions.length, icon: Brain },
    { title: 'High Risk Services', value: predictions.filter(p => p.severity === 'high' || p.severity === 'critical').length, icon: AlertTriangle },
    { title: 'Services Monitored', value: 127, icon: Server },
    { title: 'Prediction Accuracy', value: '94.2%', icon: TrendingUp, trend: { value: 2.1, isPositive: true } }
  ]

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-textPrimary">AI Incident Prediction</h2>
          <p className="text-textSecondary mt-1">Proactive monitoring and incident forecasting</p>
        </div>
        <div className="mt-4 sm:mt-0">
          <div className="flex items-center space-x-2">
            <div className="status-indicator bg-success"></div>
            <span className="text-sm text-textSecondary">AI Models Active</span>
          </div>
        </div>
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
            variant={stat.title === 'High Risk Services' && stat.value > 0 ? 'alert' : 'default'}
          />
        ))}
      </div>

      {/* Analysis Status */}
      {isAnalyzing && (
        <AlertNotification
          variant="info"
          title="AI Analysis in Progress"
          message="Machine learning models are analyzing your infrastructure data to identify potential incidents..."
        />
      )}

      {/* Predictions */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-textPrimary">Predicted Incidents</h3>
        
        {predictions.length === 0 && !isAnalyzing ? (
          <div className="card p-8 text-center">
            <Shield className="h-12 w-12 text-success mx-auto mb-4" />
            <h3 className="text-lg font-medium text-textPrimary mb-2">All Systems Healthy</h3>
            <p className="text-textSecondary">No potential incidents detected in the next 24 hours.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {predictions.map((prediction) => (
              <div key={prediction.id} className={`card p-6 border-l-4 ${getSeverityColor(prediction.severity)}`}>
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between">
                  <div className="flex-1">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-3">
                      <h4 className="text-lg font-medium text-textPrimary">{prediction.service}</h4>
                      <div className="flex items-center space-x-4 mt-2 sm:mt-0">
                        <span className="text-sm text-textSecondary flex items-center">
                          <Clock className="h-4 w-4 mr-1" />
                          {prediction.timeToIncident}
                        </span>
                        <span className={`text-sm font-medium ${getSeverityColor(prediction.severity)}`}>
                          {prediction.probability}% probability
                        </span>
                      </div>
                    </div>
                    
                    <p className="text-textSecondary mb-4">{prediction.description}</p>
                    
                    <div className="bg-bg/50 rounded-md p-4">
                      <h5 className="text-sm font-medium text-textPrimary mb-2 flex items-center">
                        <Brain className="h-4 w-4 mr-2" />
                        AI Explanation
                      </h5>
                      <p className="text-sm text-textSecondary">{prediction.aiExplanation}</p>
                    </div>
                  </div>
                  
                  <div className="flex space-x-2 mt-4 lg:mt-0 lg:ml-6">
                    <button className="btn-primary text-sm">
                      Create Playbook
                    </button>
                    <button className="btn-secondary text-sm">
                      Investigate
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default IncidentPrediction
import React, { useState } from 'react'
import StatCard from './StatCard'
import { Play, Book, CheckCircle, Clock, AlertTriangle, Settings } from 'lucide-react'

interface Playbook {
  id: string
  name: string
  description: string
  triggerConditions: string[]
  steps: string[]
  lastExecuted: string
  successRate: number
  status: 'active' | 'inactive' | 'running'
}

const AutomatedPlaybooks: React.FC = () => {
  const [playbooks] = useState<Playbook[]>([
    {
      id: '1',
      name: 'Memory Leak Mitigation',
      description: 'Automatically restart services showing memory leak patterns',
      triggerConditions: ['Memory usage > 90%', 'Memory growth rate > 5%/hour'],
      steps: [
        'Capture heap dump for analysis',
        'Gracefully drain traffic from instance',
        'Restart service instance',
        'Verify service health',
        'Restore traffic routing'
      ],
      lastExecuted: '2 hours ago',
      successRate: 95,
      status: 'active'
    },
    {
      id: '2',
      name: 'Database Connection Recovery',
      description: 'Resolve database connection pool exhaustion',
      triggerConditions: ['Connection pool > 85%', 'Failed connections > 5/min'],
      steps: [
        'Identify long-running connections',
        'Kill idle connections > 30 minutes',
        'Increase connection pool size temporarily',
        'Alert database administrators',
        'Monitor connection usage'
      ],
      lastExecuted: '1 day ago',
      successRate: 89,
      status: 'active'
    },
    {
      id: '3',
      name: 'Cache Warming',
      description: 'Pre-populate cache during low traffic periods',
      triggerConditions: ['Cache hit rate < 80%', 'Peak hours approaching'],
      steps: [
        'Identify most requested content',
        'Pre-fetch top 1000 resources',
        'Warm edge cache locations',
        'Verify cache performance',
        'Schedule next warming cycle'
      ],
      lastExecuted: '6 hours ago',
      successRate: 98,
      status: 'running'
    },
    {
      id: '4',
      name: 'Security Incident Response',
      description: 'Respond to detected security anomalies',
      triggerConditions: ['Failed auth > 100/min', 'Suspicious IP patterns'],
      steps: [
        'Block suspicious IP addresses',
        'Enable additional logging',
        'Notify security team',
        'Generate incident report',
        'Monitor for escalation'
      ],
      lastExecuted: 'Never',
      successRate: 0,
      status: 'inactive'
    }
  ])

  const [selectedPlaybook, setSelectedPlaybook] = useState<Playbook | null>(null)

  const stats = [
    { title: 'Active Playbooks', value: playbooks.filter(p => p.status === 'active').length, icon: Book },
    { title: 'Executions Today', value: 12, icon: Play },
    { title: 'Success Rate', value: '93.2%', icon: CheckCircle, trend: { value: 1.5, isPositive: true } },
    { title: 'Avg Response Time', value: '45s', icon: Clock }
  ]

  const getStatusColor = (status: string) => {
    const colors = {
      active: 'bg-success text-white',
      inactive: 'bg-gray-600 text-textSecondary',
      running: 'bg-warning text-white animate-pulse'
    }
    return colors[status as keyof typeof colors] || colors.inactive
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-textPrimary">Automated Remediation Playbooks</h2>
          <p className="text-textSecondary mt-1">Pre-configured responses to common incidents</p>
        </div>
        <button className="mt-4 sm:mt-0 btn-primary">
          Create New Playbook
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

      {/* Playbooks Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-textPrimary">Available Playbooks</h3>
          {playbooks.map((playbook) => (
            <div 
              key={playbook.id} 
              className={`card p-4 cursor-pointer transition-all duration-200 hover:shadow-glow ${
                selectedPlaybook?.id === playbook.id ? 'ring-2 ring-primary' : ''
              }`}
              onClick={() => setSelectedPlaybook(playbook)}
            >
              <div className="flex items-start justify-between mb-3">
                <h4 className="text-md font-medium text-textPrimary">{playbook.name}</h4>
                <span className={`px-2 py-1 text-xs rounded-full ${getStatusColor(playbook.status)}`}>
                  {playbook.status}
                </span>
              </div>
              
              <p className="text-sm text-textSecondary mb-3">{playbook.description}</p>
              
              <div className="flex items-center justify-between text-xs text-textSecondary">
                <span>Success: {playbook.successRate}%</span>
                <span>Last run: {playbook.lastExecuted}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Playbook Details */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-textPrimary">Playbook Details</h3>
          {selectedPlaybook ? (
            <div className="card p-6">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-lg font-medium text-textPrimary">{selectedPlaybook.name}</h4>
                <div className="flex space-x-2">
                  <button className="btn-secondary text-sm">
                    <Settings className="h-4 w-4 mr-1" />
                    Edit
                  </button>
                  <button className="btn-primary text-sm">
                    <Play className="h-4 w-4 mr-1" />
                    Execute
                  </button>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <h5 className="text-sm font-medium text-textPrimary mb-2">Trigger Conditions</h5>
                  <ul className="space-y-1">
                    {selectedPlaybook.triggerConditions.map((condition, index) => (
                      <li key={index} className="text-sm text-textSecondary flex items-center">
                        <AlertTriangle className="h-3 w-3 mr-2 text-warning" />
                        {condition}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h5 className="text-sm font-medium text-textPrimary mb-2">Execution Steps</h5>
                  <ol className="space-y-2">
                    {selectedPlaybook.steps.map((step, index) => (
                      <li key={index} className="text-sm text-textSecondary flex items-start">
                        <span className="bg-primary text-white rounded-full w-5 h-5 flex items-center justify-center text-xs mr-3 mt-0.5 flex-shrink-0">
                          {index + 1}
                        </span>
                        {step}
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="bg-bg/50 rounded-md p-4">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-textSecondary">Success Rate:</span>
                      <span className="ml-2 font-medium text-textPrimary">{selectedPlaybook.successRate}%</span>
                    </div>
                    <div>
                      <span className="text-textSecondary">Last Executed:</span>
                      <span className="ml-2 font-medium text-textPrimary">{selectedPlaybook.lastExecuted}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="card p-8 text-center">
              <Book className="h-12 w-12 text-textSecondary mx-auto mb-4" />
              <p className="text-textSecondary">Select a playbook to view details and execution steps</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default AutomatedPlaybooks
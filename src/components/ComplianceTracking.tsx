import React, { useState } from 'react'
import StatCard from './StatCard'
import AlertNotification from './AlertNotification'
import { Shield, CheckCircle, AlertTriangle, Clock, FileText, Lock } from 'lucide-react'

interface ComplianceCheck {
  id: string
  framework: string
  control: string
  status: 'compliant' | 'non-compliant' | 'warning' | 'pending'
  lastChecked: string
  description: string
  remediation?: string
}

const ComplianceTracking: React.FC = () => {
  const [selectedFramework, setSelectedFramework] = useState('SOC2')
  
  const [complianceChecks] = useState<ComplianceCheck[]>([
    {
      id: '1',
      framework: 'SOC2',
      control: 'CC6.1 - Logical Access Controls',
      status: 'compliant',
      lastChecked: '2 hours ago',
      description: 'User access controls and authentication mechanisms are properly implemented',
    },
    {
      id: '2',
      framework: 'SOC2',
      control: 'CC6.2 - Access Revocation',
      status: 'non-compliant',
      lastChecked: '1 hour ago',
      description: 'Found 3 users with access not revoked within required timeframe',
      remediation: 'Review and revoke access for terminated employees within 24 hours'
    },
    {
      id: '3',
      framework: 'SOC2',
      control: 'CC7.1 - Data Transmission',
      status: 'warning',
      lastChecked: '30 minutes ago',
      description: 'Some API endpoints not using latest TLS version',
      remediation: 'Upgrade to TLS 1.3 for all external-facing APIs'
    },
    {
      id: '4',
      framework: 'GDPR',
      control: 'Art. 32 - Data Protection Measures',
      status: 'compliant',
      lastChecked: '1 hour ago',
      description: 'Encryption and access controls meet GDPR requirements',
    },
    {
      id: '5',
      framework: 'GDPR',
      control: 'Art. 25 - Data Protection by Design',
      status: 'pending',
      lastChecked: 'Never',
      description: 'Assessment of privacy-by-design implementation in progress',
    },
    {
      id: '6',
      framework: 'HIPAA',
      control: '164.312(a)(1) - Access Control',
      status: 'compliant',
      lastChecked: '4 hours ago',
      description: 'Healthcare data access controls properly configured',
    }
  ])

  const frameworks = ['SOC2', 'GDPR', 'HIPAA', 'PCI-DSS']
  
  const filteredChecks = complianceChecks.filter(check => check.framework === selectedFramework)
  
  const getComplianceStats = () => {
    const total = filteredChecks.length
    const compliant = filteredChecks.filter(c => c.status === 'compliant').length
    const nonCompliant = filteredChecks.filter(c => c.status === 'non-compliant').length
    const warnings = filteredChecks.filter(c => c.status === 'warning').length
    
    return { total, compliant, nonCompliant, warnings }
  }

  const stats = getComplianceStats()

  const statCards = [
    { 
      title: 'Compliance Score', 
      value: `${Math.round((stats.compliant / stats.total) * 100)}%`, 
      icon: Shield,
      trend: { value: 2, isPositive: true }
    },
    { 
      title: 'Compliant Controls', 
      value: stats.compliant, 
      icon: CheckCircle 
    },
    { 
      title: 'Non-Compliant', 
      value: stats.nonCompliant, 
      icon: AlertTriangle,
      variant: stats.nonCompliant > 0 ? 'alert' as const : 'default' as const
    },
    { 
      title: 'Warnings', 
      value: stats.warnings, 
      icon: Clock 
    }
  ]

  const getStatusColor = (status: string) => {
    const colors = {
      compliant: 'text-success',
      'non-compliant': 'text-error',
      warning: 'text-warning',
      pending: 'text-textSecondary'
    }
    return colors[status as keyof typeof colors] || colors.pending
  }

  const getStatusIcon = (status: string) => {
    const icons = {
      compliant: CheckCircle,
      'non-compliant': AlertTriangle,
      warning: AlertTriangle,
      pending: Clock
    }
    return icons[status as keyof typeof icons] || Clock
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-textPrimary">Compliance Tracking</h2>
          <p className="text-textSecondary mt-1">Monitor adherence to regulatory standards</p>
        </div>
        <button className="mt-4 sm:mt-0 btn-primary">
          <FileText className="h-4 w-4 mr-2" />
          Generate Report
        </button>
      </div>

      {/* Framework Selector */}
      <div className="flex flex-wrap gap-2">
        {frameworks.map((framework) => (
          <button
            key={framework}
            onClick={() => setSelectedFramework(framework)}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
              selectedFramework === framework
                ? 'bg-primary text-white'
                : 'bg-surface text-textSecondary hover:text-textPrimary hover:bg-gray-700'
            }`}
          >
            {framework}
          </button>
        ))}
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((stat, index) => (
          <StatCard
            key={index}
            title={stat.title}
            value={stat.value}
            icon={stat.icon}
            trend={stat.trend}
            variant={stat.variant}
          />
        ))}
      </div>

      {/* Alerts */}
      {stats.nonCompliant > 0 && (
        <AlertNotification
          variant="error"
          title="Compliance Issues Detected"
          message={`${stats.nonCompliant} control(s) are non-compliant with ${selectedFramework} requirements. Immediate action required.`}
        />
      )}

      {stats.warnings > 0 && (
        <AlertNotification
          variant="warning"
          title="Compliance Warnings"
          message={`${stats.warnings} control(s) have warnings that should be addressed to maintain compliance.`}
        />
      )}

      {/* Compliance Controls */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-textPrimary">{selectedFramework} Controls</h3>
        <div className="space-y-3">
          {filteredChecks.map((check) => {
            const StatusIcon = getStatusIcon(check.status)
            return (
              <div key={check.id} className="card p-6">
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between">
                  <div className="flex-1">
                    <div className="flex items-center mb-3">
                      <StatusIcon className={`h-5 w-5 mr-2 ${getStatusColor(check.status)}`} />
                      <h4 className="text-md font-medium text-textPrimary">{check.control}</h4>
                      <span className={`ml-3 px-2 py-1 text-xs rounded-full font-medium ${
                        check.status === 'compliant' ? 'bg-success/20 text-success' :
                        check.status === 'non-compliant' ? 'bg-error/20 text-error' :
                        check.status === 'warning' ? 'bg-warning/20 text-warning' :
                        'bg-gray-600/20 text-textSecondary'
                      }`}>
                        {check.status.replace('-', ' ')}
                      </span>
                    </div>
                    
                    <p className="text-sm text-textSecondary mb-3">{check.description}</p>
                    
                    {check.remediation && (
                      <div className="bg-bg/50 rounded-md p-3 mb-3">
                        <h5 className="text-sm font-medium text-textPrimary mb-1 flex items-center">
                          <Lock className="h-4 w-4 mr-1" />
                          Recommended Action
                        </h5>
                        <p className="text-sm text-textSecondary">{check.remediation}</p>
                      </div>
                    )}
                    
                    <div className="text-xs text-textSecondary">
                      Last checked: {check.lastChecked}
                    </div>
                  </div>
                  
                  <div className="flex space-x-2 mt-4 lg:mt-0 lg:ml-6">
                    {check.status === 'non-compliant' && (
                      <button className="btn-primary text-sm">
                        Remediate
                      </button>
                    )}
                    <button className="btn-secondary text-sm">
                      View Details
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

export default ComplianceTracking
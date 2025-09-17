import React, { useState } from 'react'
import DashboardLayout from './components/DashboardLayout'
import IncidentPrediction from './components/IncidentPrediction'
import AutomatedPlaybooks from './components/AutomatedPlaybooks'
import CostOptimization from './components/CostOptimization'
import ComplianceTracking from './components/ComplianceTracking'
import PerformanceMetrics from './components/PerformanceMetrics'
import { Shield, Brain, Wrench, DollarSign, CheckCircle, Trophy } from 'lucide-react'

interface NavigationItem {
  id: string
  name: string
  icon: React.ComponentType<any>
  component: React.ComponentType
}

const navigationItems: NavigationItem[] = [
  { id: 'prediction', name: 'AI Incident Prediction', icon: Brain, component: IncidentPrediction },
  { id: 'playbooks', name: 'Automated Playbooks', icon: Wrench, component: AutomatedPlaybooks },
  { id: 'cost', name: 'Cost Optimization', icon: DollarSign, component: CostOptimization },
  { id: 'compliance', name: 'Compliance Tracking', icon: CheckCircle, component: ComplianceTracking },
  { id: 'performance', name: 'Performance Metrics', icon: Trophy, component: PerformanceMetrics },
]

function App() {
  const [activeTab, setActiveTab] = useState('prediction')
  
  const activeComponent = navigationItems.find(item => item.id === activeTab)?.component
  const ActiveComponent = activeComponent || IncidentPrediction

  return (
    <DashboardLayout
      navigationItems={navigationItems}
      activeTab={activeTab}
      onTabChange={setActiveTab}
    >
      <div className="animate-fade-in">
        <ActiveComponent />
      </div>
    </DashboardLayout>
  )
}

export default App
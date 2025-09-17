import React from 'react'
import { Shield, Menu, X } from 'lucide-react'

interface NavigationItem {
  id: string
  name: string
  icon: React.ComponentType<any>
  component: React.ComponentType
}

interface DashboardLayoutProps {
  navigationItems: NavigationItem[]
  activeTab: string
  onTabChange: (tab: string) => void
  children: React.ReactNode
}

const DashboardLayout: React.FC<DashboardLayoutProps> = ({
  navigationItems,
  activeTab,
  onTabChange,
  children
}) => {
  const [sidebarOpen, setSidebarOpen] = React.useState(false)

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="bg-surface border-b border-gray-700/50 px-4 sm:px-6 lg:px-8">
        <div className="max-w-screen-xl mx-auto">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="lg:hidden p-2 rounded-md text-textSecondary hover:text-textPrimary hover:bg-gray-700 transition-colors"
              >
                {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
              <div className="flex items-center ml-2 lg:ml-0">
                <Shield className="h-8 w-8 text-primary" />
                <h1 className="ml-3 text-xl font-bold text-textPrimary">
                  ProactiveAI Ops
                </h1>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="hidden sm:block">
                <span className="text-sm text-textSecondary">
                  Predict and prevent operational incidents
                </span>
              </div>
              <div className="status-indicator bg-success animate-pulse-glow"></div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex">
          {/* Sidebar */}
          <aside className={`
            ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
            lg:translate-x-0 transition-transform duration-300 ease-in-out
            fixed lg:static inset-y-0 left-0 z-50 w-64 bg-surface border-r border-gray-700/50
            lg:border-none pt-16 lg:pt-8
          `}>
            <nav className="p-4">
              <ul className="space-y-2">
                {navigationItems.map((item) => {
                  const Icon = item.icon
                  return (
                    <li key={item.id}>
                      <button
                        onClick={() => {
                          onTabChange(item.id)
                          setSidebarOpen(false)
                        }}
                        className={`
                          w-full flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200
                          ${activeTab === item.id
                            ? 'bg-primary text-white shadow-glow'
                            : 'text-textSecondary hover:text-textPrimary hover:bg-gray-700'
                          }
                        `}
                      >
                        <Icon className="mr-3 h-5 w-5" />
                        {item.name}
                      </button>
                    </li>
                  )
                })}
              </ul>
            </nav>
          </aside>

          {/* Main Content */}
          <main className="flex-1 lg:ml-8 py-8">
            {children}
          </main>
        </div>
      </div>

      {/* Overlay for mobile sidebar */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  )
}

export default DashboardLayout
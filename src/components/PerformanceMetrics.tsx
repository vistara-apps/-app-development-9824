import React, { useState } from 'react'
import StatCard from './StatCard'
import { Trophy, Target, TrendingUp, Users, Star, Award, Zap, Clock } from 'lucide-react'

interface TeamMember {
  id: string
  name: string
  role: string
  score: number
  incidentsResolved: number
  avgResponseTime: string
  achievements: string[]
  level: number
}

interface Achievement {
  id: string
  name: string
  description: string
  icon: string
  rarity: 'common' | 'rare' | 'epic' | 'legendary'
}

const PerformanceMetrics: React.FC = () => {
  const [teamMembers] = useState<TeamMember[]>([
    {
      id: '1',
      name: 'Sarah Chen',
      role: 'Senior SRE',
      score: 2850,
      incidentsResolved: 47,
      avgResponseTime: '2.3 min',
      achievements: ['Quick Responder', 'Problem Solver', 'Team Player'],
      level: 8
    },
    {
      id: '2',
      name: 'Mike Rodriguez',
      role: 'DevOps Engineer',
      score: 2640,
      incidentsResolved: 39,
      avgResponseTime: '3.1 min',
      achievements: ['Automation Master', 'Cost Saver'],
      level: 7
    },
    {
      id: '3',
      name: 'Emily Johnson',
      role: 'Platform Engineer',
      score: 2420,
      incidentsResolved: 33,
      avgResponseTime: '2.8 min',
      achievements: ['Early Bird', 'Security Champion'],
      level: 6
    },
    {
      id: '4',
      name: 'David Kim',
      role: 'SRE',
      score: 2180,
      incidentsResolved: 28,
      avgResponseTime: '4.2 min',
      achievements: ['Documentation Hero'],
      level: 5
    }
  ])

  const [achievements] = useState<Achievement[]>([
    {
      id: '1',
      name: 'Quick Responder',
      description: 'Respond to incidents in under 60 seconds',
      icon: '⚡',
      rarity: 'rare'
    },
    {
      id: '2',
      name: 'Problem Solver',
      description: 'Resolve 10 incidents in a single day',
      icon: '🔧',
      rarity: 'epic'
    },
    {
      id: '3',
      name: 'Team Player',
      description: 'Assist teammates with 5+ incidents',
      icon: '🤝',
      rarity: 'common'
    },
    {
      id: '4',
      name: 'Automation Master',
      description: 'Create automated solutions for 15+ recurring issues',
      icon: '🤖',
      rarity: 'legendary'
    },
    {
      id: '5',
      name: 'Cost Saver',
      description: 'Implement optimizations saving $10k+ per month',
      icon: '💰',
      rarity: 'epic'
    }
  ])

  const stats = [
    { 
      title: 'Team Performance Score', 
      value: '92.4', 
      icon: Trophy,
      trend: { value: 3.2, isPositive: true }
    },
    { 
      title: 'Active Team Members', 
      value: teamMembers.length, 
      icon: Users 
    },
    { 
      title: 'Avg Response Time', 
      value: '3.1 min', 
      icon: Clock,
      trend: { value: -12, isPositive: true }
    },
    { 
      title: 'Incidents Resolved', 
      value: teamMembers.reduce((sum, member) => sum + member.incidentsResolved, 0), 
      icon: Target,
      trend: { value: 8, isPositive: true }
    }
  ]

  const getRarityColor = (rarity: string) => {
    const colors = {
      common: 'border-gray-400 bg-gray-100',
      rare: 'border-blue-400 bg-blue-100',
      epic: 'border-purple-400 bg-purple-100',
      legendary: 'border-yellow-400 bg-yellow-100'
    }
    return colors[rarity as keyof typeof colors] || colors.common
  }

  const getLevelColor = (level: number) => {
    if (level >= 8) return 'text-yellow-400'
    if (level >= 6) return 'text-purple-400'
    if (level >= 4) return 'text-blue-400'
    return 'text-gray-400'
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-textPrimary">Performance Metrics</h2>
          <p className="text-textSecondary mt-1">Gamified team performance and achievements</p>
        </div>
        <div className="mt-4 sm:mt-0 flex space-x-2">
          <button className="btn-secondary">
            View Leaderboard
          </button>
          <button className="btn-primary">
            Add Achievement
          </button>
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
          />
        ))}
      </div>

      {/* Team Leaderboard */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-textPrimary flex items-center">
            <Trophy className="h-5 w-5 mr-2 text-accent" />
            Team Leaderboard
          </h3>
          <div className="space-y-3">
            {teamMembers.map((member, index) => (
              <div key={member.id} className="card p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`
                      w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm
                      ${index === 0 ? 'bg-yellow-500 text-white' :
                        index === 1 ? 'bg-gray-400 text-white' :
                        index === 2 ? 'bg-amber-600 text-white' :
                        'bg-surface text-textSecondary'}
                    `}>
                      {index + 1}
                    </div>
                    <div>
                      <h4 className="text-md font-medium text-textPrimary">{member.name}</h4>
                      <p className="text-sm text-textSecondary">{member.role}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center space-x-2">
                      <Star className={`h-4 w-4 ${getLevelColor(member.level)}`} />
                      <span className="text-sm font-medium text-textPrimary">
                        Level {member.level}
                      </span>
                    </div>
                    <p className="text-lg font-bold text-primary">{member.score.toLocaleString()}</p>
                  </div>
                </div>
                
                <div className="mt-3 grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-textSecondary">Incidents: </span>
                    <span className="font-medium text-textPrimary">{member.incidentsResolved}</span>
                  </div>
                  <div>
                    <span className="text-textSecondary">Avg Response: </span>
                    <span className="font-medium text-textPrimary">{member.avgResponseTime}</span>
                  </div>
                </div>
                
                <div className="mt-3">
                  <div className="flex flex-wrap gap-1">
                    {member.achievements.map((achievement, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-1 text-xs bg-primary/20 text-primary rounded-full"
                      >
                        {achievement}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Achievements */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-textPrimary flex items-center">
            <Award className="h-5 w-5 mr-2 text-accent" />
            Available Achievements
          </h3>
          <div className="space-y-3">
            {achievements.map((achievement) => (
              <div key={achievement.id} className={`
                card p-4 border-l-4 ${getRarityColor(achievement.rarity)}
              `}>
                <div className="flex items-start space-x-3">
                  <div className="text-2xl">{achievement.icon}</div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h4 className="text-md font-medium text-textPrimary">{achievement.name}</h4>
                      <span className={`
                        px-2 py-1 text-xs rounded-full font-medium capitalize
                        ${achievement.rarity === 'legendary' ? 'bg-yellow-100 text-yellow-800' :
                          achievement.rarity === 'epic' ? 'bg-purple-100 text-purple-800' :
                          achievement.rarity === 'rare' ? 'bg-blue-100 text-blue-800' :
                          'bg-gray-100 text-gray-800'}
                      `}>
                        {achievement.rarity}
                      </span>
                    </div>
                    <p className="text-sm text-textSecondary mt-1">{achievement.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Performance Chart Placeholder */}
      <div className="card p-6">
        <h3 className="text-lg font-semibold text-textPrimary mb-4 flex items-center">
          <TrendingUp className="h-5 w-5 mr-2" />
          Performance Trends (Last 30 Days)
        </h3>
        <div className="space-y-4">
          {[
            { metric: 'Average Response Time', value: '3.1 min', change: -12, target: '< 5 min' },
            { metric: 'Incident Resolution Rate', value: '98.2%', change: 2.1, target: '> 95%' },
            { metric: 'Mean Time to Recovery', value: '18 min', change: -15, target: '< 30 min' },
            { metric: 'System Uptime', value: '99.97%', change: 0.05, target: '> 99.9%' }
          ].map((item) => (
            <div key={item.metric} className="flex items-center justify-between">
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-textPrimary">{item.metric}</span>
                  <span className="text-sm text-textSecondary">Target: {item.target}</span>
                </div>
                <div className="flex items-center space-x-2 mt-1">
                  <span className="text-lg font-medium text-textPrimary">{item.value}</span>
                  <span className={`text-sm ${item.change > 0 ? 'text-success' : 'text-error'}`}>
                    {item.change > 0 ? '+' : ''}{item.change}%
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default PerformanceMetrics
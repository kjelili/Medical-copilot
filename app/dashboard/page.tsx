'use client'

import { useState } from 'react'
import { Activity, Heart, TrendingUp, AlertCircle, Calendar, Plus } from 'lucide-react'
import { motion } from 'framer-motion'
import Link from 'next/link'

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState('overview')

  return (
    <div className="min-h-screen bg-secondary-50">
      {/* Dashboard Header */}
      <header className="bg-white border-b border-secondary-200 sticky top-0 z-40">
        <div className="container-custom">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center space-x-2">
              <Activity className="w-6 h-6 text-primary-600" />
              <span className="text-xl font-semibold text-secondary-900">Soma</span>
            </Link>
            <nav className="hidden md:flex items-center space-x-6">
              <a href="#overview" className="text-secondary-600 hover:text-secondary-900 transition-colors">
                Overview
              </a>
              <a href="#health-graph" className="text-secondary-600 hover:text-secondary-900 transition-colors">
                Health Graph
              </a>
              <a href="#insights" className="text-secondary-600 hover:text-secondary-900 transition-colors">
                Insights
              </a>
            </nav>
            <button className="btn btn-primary touch-friendly">
              <Plus className="w-4 h-4 mr-2" />
              Log Symptom
            </button>
          </div>
        </div>
      </header>

      <main className="container-custom section-padding">
        {/* Welcome Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-secondary-900 mb-2">
            Welcome Back
          </h1>
          <p className="text-secondary-600">
            Your longitudinal health graph is continuously updating.
          </p>
        </motion.div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {metrics.map((metric, index) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="card"
            >
              <div className="flex items-center justify-between mb-2">
                <div className={`p-2 rounded-lg ${metric.iconBg}`}>
                  <metric.icon className={`w-5 h-5 ${metric.iconColor}`} />
                </div>
                {metric.trend && (
                  <span className={`text-sm font-medium ${metric.trendColor}`}>
                    {metric.trend}
                  </span>
                )}
              </div>
              <div className="text-2xl font-bold text-secondary-900 mb-1">
                {metric.value}
              </div>
              <div className="text-sm text-secondary-600">{metric.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Health Overview */}
          <div className="lg:col-span-2 space-y-8">
            {/* Recent Activity */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="card"
            >
              <h2 className="text-xl font-semibold text-secondary-900 mb-4">
                Recent Activity
              </h2>
              <div className="space-y-4">
                {recentActivity.map((activity, index) => (
                  <div key={index} className="flex items-start gap-4 pb-4 border-b border-secondary-100 last:border-0 last:pb-0">
                    <div className={`p-2 rounded-lg ${activity.iconBg} flex-shrink-0`}>
                      <activity.icon className={`w-4 h-4 ${activity.iconColor}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-secondary-900">{activity.title}</p>
                      <p className="text-xs text-secondary-500 mt-1">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Health Trends */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="card"
            >
              <h2 className="text-xl font-semibold text-secondary-900 mb-4">
                Health Trends
              </h2>
              <div className="h-64 flex items-center justify-center bg-secondary-50 rounded-lg border border-secondary-200">
                <p className="text-secondary-500">Chart visualization coming soon</p>
              </div>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Alerts */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="card bg-accent-50 border-accent-200"
            >
              <div className="flex items-center gap-2 mb-4">
                <AlertCircle className="w-5 h-5 text-accent-600" />
                <h2 className="text-xl font-semibold text-secondary-900">
                  Alerts
                </h2>
              </div>
              <div className="space-y-3">
                <div className="p-3 bg-white rounded-lg border border-accent-200">
                  <p className="text-sm font-medium text-secondary-900 mb-1">
                    Baseline Confidence: High
                  </p>
                  <p className="text-xs text-secondary-600">
                    Your health graph is 92% stable
                  </p>
                </div>
                <div className="p-3 bg-white rounded-lg border border-accent-200">
                  <p className="text-sm font-medium text-secondary-900 mb-1">
                    No Active Deviations
                  </p>
                  <p className="text-xs text-secondary-600">
                    All metrics within normal range
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Quick Actions */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="card"
            >
              <h2 className="text-xl font-semibold text-secondary-900 mb-4">
                Quick Actions
              </h2>
              <div className="space-y-2">
                <button className="w-full btn btn-outline touch-friendly text-left justify-start">
                  <Calendar className="w-4 h-4 mr-2" />
                  Log Daily Check-in
                </button>
                <button className="w-full btn btn-outline touch-friendly text-left justify-start">
                  <Activity className="w-4 h-4 mr-2" />
                  View Health Graph
                </button>
                <button className="w-full btn btn-outline touch-friendly text-left justify-start">
                  <TrendingUp className="w-4 h-4 mr-2" />
                  Generate Clinical Brief
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </main>
    </div>
  )
}

const metrics = [
  {
    icon: Activity,
    iconBg: 'bg-primary-100',
    iconColor: 'text-primary-600',
    value: '92%',
    label: 'Baseline Confidence',
    trend: '+2%',
    trendColor: 'text-success-600',
  },
  {
    icon: Heart,
    iconBg: 'bg-accent-100',
    iconColor: 'text-accent-600',
    value: '68 BPM',
    label: 'Resting Heart Rate',
    trend: 'Normal',
    trendColor: 'text-success-600',
  },
  {
    icon: TrendingUp,
    iconBg: 'bg-success-100',
    iconColor: 'text-success-600',
    value: '7.2 hrs',
    label: 'Avg Sleep',
    trend: '+0.3h',
    trendColor: 'text-success-600',
  },
  {
    icon: AlertCircle,
    iconBg: 'bg-secondary-100',
    iconColor: 'text-secondary-600',
    value: '0',
    label: 'Active Alerts',
    trend: null,
    trendColor: '',
  },
]

const recentActivity = [
  {
    icon: Heart,
    iconBg: 'bg-primary-100',
    iconColor: 'text-primary-600',
    title: 'Resting heart rate logged',
    time: '2 hours ago',
  },
  {
    icon: Activity,
    iconBg: 'bg-success-100',
    iconColor: 'text-success-600',
    title: 'Daily check-in completed',
    time: '1 day ago',
  },
  {
    icon: TrendingUp,
    iconBg: 'bg-secondary-100',
    iconColor: 'text-secondary-600',
    title: 'Health graph updated',
    time: '2 days ago',
  },
]

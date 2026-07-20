'use client'

import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { 
  BarChart3, 
  Target, 
  TrendingUp, 
  Flame, 
  CheckCircle, 
  Zap, 
  Trophy 
} from 'lucide-react'
import { useRoutines } from './routine-context'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
  RadialBarChart,
  RadialBar,
  AreaChart,
  Area,
  Tooltip
} from 'recharts'

const AnimatedWrapper = ({ children, delay = 0 }: { children: React.ReactNode, delay?: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  )
}

export default function Analytics() {
  const { routines } = useRoutines()
  const [mounted, setMounted] = useState(false)
  
  useEffect(() => {
    setMounted(true)
  }, [])

  const totalTasks = routines.length;
  const completedTasks = routines.filter(r => r.completed).length;
  const completionScore = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;
  const activeStreak = routines.some(r => r.completed) ? 12 : 0; // Using a mock 12 for streak as we only have single day context

  const weeklyData = [
    { name: 'Mon', value: totalTasks > 0 ? 65 : 0 },
    { name: 'Tue', value: totalTasks > 0 ? 80 : 0 },
    { name: 'Wed', value: totalTasks > 0 ? 45 : 0 },
    { name: 'Thu', value: totalTasks > 0 ? 90 : 0 },
    { name: 'Fri', value: totalTasks > 0 ? 75 : 0 },
    { name: 'Sat', value: totalTasks > 0 ? 60 : 0 },
    { name: 'Sun', value: completionScore },
  ]

  const radialData = [
    { name: 'Max', value: 100, fill: 'transparent' },
    { name: 'Completion', value: completionScore, fill: '#3B82F6' },
  ]

  const monthlyData = [
    { name: 'Week 1', value: totalTasks > 0 ? 45 : 0 },
    { name: 'Week 2', value: totalTasks > 0 ? 62 : 0 },
    { name: 'Week 3', value: totalTasks > 0 ? 78 : 0 },
    { name: 'Week 4', value: completionScore },
  ]

  // Generate heatmap data (7 columns x 4 rows)
  const heatmapData = Array.from({ length: 28 }).map((_, i) => {
    // If no tasks, all blank
    if (totalTasks === 0) return { id: i, level: 0 };
    // Else Randomish level 0-5
    const levels = [0, 1, 2, 3, 4, 5]
    const weights = [1, 1, 2, 3, 4, 3]
    const weightedPool = levels.flatMap((l, idx) => Array(weights[idx]).fill(l))
    const level = weightedPool[Math.floor(Math.random() * weightedPool.length)]
    
    return { id: i, level }
  })

  const getHeatmapColor = (level: number) => {
    switch(level) {
      case 0: return 'bg-gray-100 dark:bg-slate-800'
      case 1: return 'bg-primary/20'
      case 2: return 'bg-primary/40'
      case 3: return 'bg-primary/60'
      case 4: return 'bg-primary/80'
      case 5: return 'bg-primary'
      default: return 'bg-gray-100 dark:bg-slate-800'
    }
  }

  return (
    <section id="analytics" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block py-1 px-3 rounded-full bg-secondary/10 text-secondary text-sm font-semibold tracking-wider mb-4">
            ANALYTICS
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 font-heading">
            Insights That Drive Results
          </h2>
          <p className="text-xl text-gray-600">
            Understand your habits with powerful visual analytics and detailed statistics.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mt-16">
          {/* Card 1: Weekly Activity */}
          <AnimatedWrapper delay={0.1}>
            <div className="bg-white rounded-[20px] p-6 border border-border shadow-sm h-full">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-blue-50 rounded-lg text-primary">
                  <BarChart3 size={20} />
                </div>
                <h3 className="font-semibold text-lg text-gray-900">Weekly Activity</h3>
              </div>
              <div className="h-[250px] w-full">
                {mounted && (
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={weeklyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <XAxis 
                        dataKey="name" 
                        axisLine={false} 
                        tickLine={false} 
                        tick={{ fill: '#6B7280', fontSize: 12 }} 
                        dy={10}
                      />
                      <YAxis 
                        axisLine={false} 
                        tickLine={false} 
                        tick={{ fill: '#6B7280', fontSize: 12 }} 
                      />
                      <Tooltip 
                        cursor={{ fill: 'rgba(59, 130, 246, 0.05)' }} 
                        contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                      />
                      <Bar 
                        dataKey="value" 
                        fill="#3B82F6" 
                        radius={[8, 8, 0, 0]} 
                        barSize={32}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                )}
              </div>
            </div>
          </AnimatedWrapper>

          {/* Card 2: Habit Completion */}
          <AnimatedWrapper delay={0.2}>
            <div className="bg-white rounded-[20px] p-6 border border-border shadow-sm h-full flex flex-col">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-purple-50 rounded-lg text-secondary">
                  <Target size={20} />
                </div>
                <h3 className="font-semibold text-lg text-gray-900">Habit Completion</h3>
              </div>
              <div className="flex-1 flex flex-col items-center justify-center relative min-h-[250px]">
                {mounted && (
                  <div className="w-[200px] h-[200px] relative">
                    <ResponsiveContainer width="100%" height="100%">
                      <RadialBarChart 
                        cx="50%" 
                        cy="50%" 
                        innerRadius="70%" 
                        outerRadius="90%" 
                        barSize={20} 
                        data={radialData}
                        startAngle={90}
                        endAngle={-270}
                      >
                        <RadialBar
                          background={{ fill: '#F1F5F9' }}
                          dataKey="value"
                          cornerRadius={10}
                        />
                      </RadialBarChart>
                    </ResponsiveContainer>
                    <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                      <span className="text-4xl font-bold text-gray-900">78%</span>
                      <span className="text-xs text-gray-500 mt-1 uppercase tracking-wider font-medium">Avg. Completion</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </AnimatedWrapper>

          {/* Card 3: Monthly Progress */}
          <AnimatedWrapper delay={0.3}>
            <div className="bg-white rounded-[20px] p-6 border border-border shadow-sm h-full">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-green-50 rounded-lg text-green-600">
                  <TrendingUp size={20} />
                </div>
                <h3 className="font-semibold text-lg text-gray-900">Monthly Progress</h3>
              </div>
              <div className="h-[250px] w-full">
                {mounted && (
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={monthlyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <defs>
                        <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <XAxis 
                        dataKey="name" 
                        axisLine={false} 
                        tickLine={false} 
                        tick={{ fill: '#6B7280', fontSize: 12 }} 
                        dy={10}
                      />
                      <YAxis 
                        axisLine={false} 
                        tickLine={false} 
                        tick={{ fill: '#6B7280', fontSize: 12 }} 
                      />
                      <Tooltip 
                        contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                      />
                      <Area 
                        type="monotone" 
                        dataKey="value" 
                        stroke="#3B82F6" 
                        strokeWidth={3}
                        fillOpacity={1} 
                        fill="url(#colorValue)" 
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                )}
              </div>
            </div>
          </AnimatedWrapper>

          {/* Card 4: Monthly Streak */}
          <AnimatedWrapper delay={0.4}>
            <div className="bg-white rounded-[20px] p-6 border border-border shadow-sm h-full flex flex-col">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-orange-50 rounded-lg text-orange-500">
                  <Flame size={20} />
                </div>
                <h3 className="font-semibold text-lg text-gray-900">Monthly Streak</h3>
              </div>
              <div className="flex-1 flex flex-col justify-center min-h-[250px]">
                <div className="grid grid-cols-7 gap-2">
                  {['M','T','W','T','F','S','S'].map(d => (
                    <div key={d} className="text-center text-xs font-medium text-gray-400 mb-1">{d}</div>
                  ))}
                  {heatmapData.map((data) => (
                    <div 
                      key={data.id} 
                      className={`aspect-square w-full rounded-md transition-all hover:scale-110 cursor-pointer ${getHeatmapColor(data.level)}`}
                      title={`Activity level: ${data.level}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </AnimatedWrapper>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-8">
          {[
            { label: 'Completed Tasks', value: completedTasks.toString(), icon: CheckCircle, color: 'text-green-600', bg: 'bg-green-100', delay: 0.5 },
            { label: 'Longest Streak', value: `${activeStreak} days`, icon: Flame, color: 'text-orange-500', bg: 'bg-orange-100', delay: 0.6 },
            { label: 'Current Streak', value: `${activeStreak} days`, icon: Zap, color: 'text-blue-500', bg: 'bg-blue-100', delay: 0.7 },
            { label: 'Success Rate', value: `${completionScore}%`, icon: Trophy, color: 'text-purple-600', bg: 'bg-purple-100', delay: 0.8 },
          ].map((stat, i) => (
            <AnimatedWrapper key={i} delay={stat.delay}>
              <div className="bg-white rounded-[20px] p-5 border border-border shadow-sm flex flex-col items-center text-center group hover:-translate-y-1 transition-transform duration-300">
                <div className={`w-12 h-12 rounded-2xl ${stat.bg} ${stat.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <stat.icon size={24} />
                </div>
                <h4 className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</h4>
                <p className="text-sm text-gray-500 font-medium">{stat.label}</p>
              </div>
            </AnimatedWrapper>
          ))}
        </div>
      </div>
    </section>
  )
}

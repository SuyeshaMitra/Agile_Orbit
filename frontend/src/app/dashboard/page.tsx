"use client";

import React from 'react';
import Navbar from '@/components/Navbar';
import { motion } from 'framer-motion';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    PieChart, Pie, Cell
} from 'recharts';
import { AlertTriangle, CheckCircle, TrendingUp, Clock, Users } from 'lucide-react';

const data = [
    { name: 'Mon', tasks: 4, blockers: 1 },
    { name: 'Tue', tasks: 7, blockers: 2 },
    { name: 'Wed', tasks: 5, blockers: 0 },
    { name: 'Thu', tasks: 8, blockers: 1 },
    { name: 'Fri', tasks: 6, blockers: 1 },
];

const COLORS = ['#004a99', '#0072bc', '#e6f0fa', '#f1f5f9'];

export default function Dashboard() {
    return (
        <main className="min-h-screen pt-28 pb-20 px-4 bg-[#f8fafc]">
            <Navbar />

            <div className="max-w-7xl mx-auto">
                <header className="mb-12">
                    <h1 className="text-4xl font-extrabold text-[#004a99] mb-2 tracking-tight">Intelligence Dashboard</h1>
                    <p className="text-gray-500">Real-time standup insights and sprint health metrics from Neo4j Knowledge Graph.</p>
                </header>

                {/* Stats Row */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
                    {[
                        { label: "Completion Rate", val: "88%", icon: CheckCircle, color: "text-emerald-600", bg: "bg-emerald-50" },
                        { label: "Active Blockers", val: "3", icon: AlertTriangle, color: "text-amber-600", bg: "bg-amber-50" },
                        { label: "Velocity Trend", val: "+12%", icon: TrendingUp, color: "text-blue-600", bg: "bg-blue-50" },
                        { label: "Avg Focus Time", val: "6.2h", icon: Clock, color: "text-[#004a99]", bg: "bg-blue-50" },
                    ].map((stat, i) => (
                        <div key={i} className="premium-card p-6 flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-400 uppercase tracking-wider mb-1">{stat.label}</p>
                                <p className={`text-2xl font-bold ${stat.color}`}>{stat.val}</p>
                            </div>
                            <div className={`p-3 rounded-2xl ${stat.bg}`}>
                                <stat.icon size={24} className={stat.color} />
                            </div>
                        </div>
                    ))}
                </div>

                {/* Charts Row */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
                    <div className="premium-card p-8">
                        <h3 className="text-xl font-bold text-[#004a99] mb-6">Weekly Productivity</h3>
                        <div className="h-80 w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={data}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                    <XAxis dataKey="name" axisLine={false} tickLine={false} />
                                    <YAxis axisLine={false} tickLine={false} />
                                    <Tooltip
                                        contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                                    />
                                    <Bar dataKey="tasks" fill="#004a99" radius={[4, 4, 0, 0]} barSize={40} />
                                    <Bar dataKey="blockers" fill="#fbbf24" radius={[4, 4, 0, 0]} barSize={40} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    <div className="premium-card p-8">
                        <h3 className="text-xl font-bold text-[#004a99] mb-6">Task Distribution</h3>
                        <div className="h-80 w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={[
                                            { name: 'Done', value: 400 },
                                            { name: 'In Progress', value: 300 },
                                            { name: 'Blocked', value: 100 },
                                            { name: 'To Do', value: 200 },
                                        ]}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={80}
                                        outerRadius={100}
                                        paddingAngle={8}
                                        dataKey="value"
                                    >
                                        {[0, 1, 2, 3].map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                        ))}
                                    </Pie>
                                    <Tooltip />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </div>

                {/* Recent Work Items */}
                <div className="premium-card p-8">
                    <h3 className="text-xl font-bold text-[#004a99] mb-6">Intelligent Work Detection</h3>
                    <div className="space-y-4">
                        {[
                            { title: "Implement Auth Flow", status: "In Progress", user: "Alice", time: "2h ago" },
                            { title: "Bug: API Timeout", status: "Blocked", user: "Bob", time: "5h ago" },
                            { title: "Update README", status: "Done", user: "Charlie", time: "Yesterday" },
                        ].map((item, i) => (
                            <div key={i} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100 hover:border-[#004a99]/20 transition-all cursor-default">
                                <div className="flex items-center gap-4">
                                    <div className={`w-3 h-3 rounded-full ${item.status === 'Done' ? 'bg-emerald-500' : item.status === 'Blocked' ? 'bg-amber-500' : 'bg-blue-500'}`} />
                                    <div>
                                        <p className="font-semibold text-slate-800">{item.title}</p>
                                        <p className="text-sm text-slate-400">Assigned to {item.user} • {item.time}</p>
                                    </div>
                                </div>
                                <span className="pill-tag">{item.status}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </main>
    );
}

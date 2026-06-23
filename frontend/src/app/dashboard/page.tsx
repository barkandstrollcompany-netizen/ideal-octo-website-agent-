"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { 
  Users, 
  Globe, 
  Mail, 
  Phone, 
  TrendingUp, 
  ArrowUpRight, 
  ArrowDownRight,
  Zap,
  Target
} from "lucide-react";
import { motion } from "framer-motion";

const stats = [
  {
    title: "Total Leads",
    value: "1,284",
    description: "+12.5% from last month",
    icon: Users,
    trend: "up",
    color: "text-blue-500",
  },
  {
    title: "Websites Built",
    value: "432",
    description: "+18.2% from last month",
    icon: Globe,
    trend: "up",
    color: "text-purple-500",
  },
  {
    title: "Email Outreach",
    value: "8,942",
    description: "+5.4% from last month",
    icon: Mail,
    trend: "up",
    color: "text-emerald-500",
  },
  {
    title: "Calls Booked",
    value: "56",
    description: "-2.1% from last month",
    icon: Phone,
    trend: "down",
    color: "text-amber-500",
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const item = {
  hidden: { y: 20, opacity: 0 },
  show: { y: 0, opacity: 1 }
};

export default function OverviewPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-white to-white/60 bg-clip-text text-transparent">
          Good morning, John
        </h2>
        <p className="text-muted-foreground">
          Here's what's happening with your agency today.
        </p>
      </div>

      <motion.div 
        variants={container}
        initial="hidden"
        animate="show"
        className="grid gap-4 md:grid-cols-2 lg:grid-cols-4"
      >
        {stats.map((stat) => (
          <motion.div key={stat.title} variants={item}>
            <Card className="bg-white/5 border-white/10 overflow-hidden relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  {stat.title}
                </CardTitle>
                <div className={`p-2 rounded-lg bg-white/5 ${stat.color}`}>
                  <stat.icon className="h-4 w-4" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="text-xs text-muted-foreground flex items-center mt-1">
                  {stat.trend === "up" ? (
                    <ArrowUpRight className="h-3 w-3 text-emerald-500 mr-1" />
                  ) : (
                    <ArrowDownRight className="h-3 w-3 text-red-500 mr-1" />
                  )}
                  <span className={stat.trend === "up" ? "text-emerald-500" : "text-red-500"}>
                    {stat.description.split(' ')[0]}
                  </span>
                  <span className="ml-1">{stat.description.split(' ').slice(1).join(' ')}</span>
                </p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="lg:col-span-4 bg-white/5 border-white/10">
          <CardHeader>
            <CardTitle>Conversion Overview</CardTitle>
            <CardDescription>
              Lead to demo website conversion rate.
            </CardDescription>
          </CardHeader>
          <CardContent className="h-[300px] flex items-center justify-center text-muted-foreground">
            <div className="flex flex-col items-center gap-2">
              <TrendingUp className="h-10 w-10 opacity-20" />
              <p>Conversion Chart Placeholder</p>
            </div>
          </CardContent>
        </Card>
        
        <Card className="lg:col-span-3 bg-white/5 border-white/10">
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>
              Latest actions from your automation.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {[
                { name: "Demo for 'Joe's Pizza'", action: "Website Generated", time: "2m ago", icon: Zap },
                { name: "Email sent to 'Floral Designs'", action: "Sequence Started", time: "15m ago", icon: Mail },
                { name: "Meeting booked with 'Apex Law'", action: "New Event", time: "1h ago", icon: Target },
                { name: "New lead 'Coastal Cafe'", action: "Crawl Complete", time: "3h ago", icon: Users },
              ].map((activity, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center border border-white/10">
                    <activity.icon className="w-4 h-4 text-primary" />
                  </div>
                  <div className="flex-1 space-y-1">
                    <p className="text-sm font-medium leading-none">{activity.name}</p>
                    <p className="text-xs text-muted-foreground">{activity.action}</p>
                  </div>
                  <div className="text-xs text-muted-foreground">{activity.time}</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

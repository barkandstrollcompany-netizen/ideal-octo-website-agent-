"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Mail, 
  Send, 
  Clock, 
  Eye, 
  MousePointer2, 
  CheckCheck,
  AlertCircle,
  Plus,
  MoreVertical,
  Search
} from "lucide-react";
import { Input } from "@/components/ui/input";

const campaigns = [
  {
    id: "1",
    name: "Cold Outreach - Pizza Shops",
    status: "Active",
    sent: 145,
    opened: 82,
    clicked: 24,
    replied: 8,
    lastSent: "10m ago",
  },
  {
    id: "2",
    name: "Follow-up - Dental Practices",
    status: "Paused",
    sent: 320,
    opened: 198,
    clicked: 45,
    replied: 12,
    lastSent: "2d ago",
  },
  {
    id: "3",
    name: "Urgent Demo Offer - Gyms",
    status: "Active",
    sent: 56,
    opened: 31,
    clicked: 9,
    replied: 3,
    lastSent: "1h ago",
  },
];

export default function EmailsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Email Sequences</h2>
          <p className="text-muted-foreground">
            Track and manage your automated outreach campaigns.
          </p>
        </div>
        <Button className="bg-primary hover:bg-primary/90">
          <Plus className="w-4 h-4 mr-2" />
          New Campaign
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        {[
          { label: "Total Sent", value: "521", icon: Send, color: "text-blue-500" },
          { label: "Open Rate", value: "59.6%", icon: Eye, color: "text-purple-500" },
          { label: "Click Rate", value: "15.2%", icon: MousePointer2, color: "text-emerald-500" },
          { label: "Reply Rate", value: "4.4%", icon: CheckCheck, color: "text-amber-500" },
        ].map((stat, i) => (
          <Card key={i} className="bg-white/5 border-white/10 p-4">
            <div className="flex items-center gap-3">
              <div className={`p-2 rounded-lg bg-white/5 ${stat.color}`}>
                <stat.icon className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground font-medium">{stat.label}</p>
                <p className="text-lg font-bold">{stat.value}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="relative w-full max-w-sm">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search campaigns..."
              className="pl-9 bg-white/5 border-white/10"
            />
          </div>
        </div>

        <div className="grid gap-4">
          {campaigns.map((campaign) => (
            <Card key={campaign.id} className="bg-white/5 border-white/10 hover:border-white/20 transition-colors">
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div className="space-y-1 flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="text-lg font-semibold">{campaign.name}</h3>
                      <Badge variant="outline" className={campaign.status === "Active" ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20" : "bg-zinc-500/10 text-zinc-500 border-zinc-500/20"}>
                        {campaign.status}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground flex items-center">
                      <Clock className="w-3.5 h-3.5 mr-1.5" />
                      Last sent {campaign.lastSent}
                    </p>
                  </div>
                  
                  <div className="flex flex-wrap items-center gap-8 md:gap-12">
                    <div className="text-center">
                      <p className="text-[10px] uppercase text-muted-foreground font-semibold tracking-wider mb-1">Sent</p>
                      <p className="text-lg font-bold">{campaign.sent}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-[10px] uppercase text-muted-foreground font-semibold tracking-wider mb-1">Opened</p>
                      <p className="text-lg font-bold">{campaign.opened}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-[10px] uppercase text-muted-foreground font-semibold tracking-wider mb-1">Clicked</p>
                      <p className="text-lg font-bold">{campaign.clicked}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-[10px] uppercase text-muted-foreground font-semibold tracking-wider mb-1">Replied</p>
                      <p className="text-lg font-bold text-primary">{campaign.replied}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm" className="bg-white/5 border-white/10">
                      Stats
                    </Button>
                    <Button variant="outline" size="icon" className="h-9 w-9 bg-white/5 border-white/10">
                      <MoreVertical className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}

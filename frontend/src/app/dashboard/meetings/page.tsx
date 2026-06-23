"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Calendar as CalendarIcon, 
  Clock, 
  Video, 
  User, 
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  Plus,
  Settings
} from "lucide-react";

const meetings = [
  {
    id: "1",
    title: "Website Demo Review - Joe's Pizza",
    prospect: "Joe Rossi",
    time: "Today, 2:00 PM",
    duration: "30 min",
    type: "Google Meet",
    status: "Upcoming",
  },
  {
    id: "2",
    title: "New Client Onboarding - Apex Gym",
    prospect: "Sarah Miller",
    time: "Tomorrow, 10:00 AM",
    duration: "45 min",
    type: "Zoom",
    status: "Upcoming",
  },
  {
    id: "3",
    title: "Follow-up Call - Smith Law",
    prospect: "Robert Smith",
    time: "Friday, 4:30 PM",
    duration: "15 min",
    type: "Phone",
    status: "Confirmed",
  },
];

export default function MeetingsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Meetings</h2>
          <p className="text-muted-foreground">
            View and manage your upcoming sales calls and demos.
          </p>
        </div>
        <Button className="bg-primary hover:bg-primary/90">
          <Plus className="w-4 h-4 mr-2" />
          Schedule Meeting
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2 bg-white/5 border-white/10">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Upcoming Calls</CardTitle>
              <CardDescription>You have 3 meetings scheduled for this week.</CardDescription>
            </div>
            <div className="flex items-center gap-1">
              <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-white/5">
                <ChevronLeft className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-white/5">
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {meetings.map((meeting) => (
                <div key={meeting.id} className="flex flex-col md:flex-row md:items-center justify-between p-4 rounded-xl bg-white/5 border border-white/10 hover:border-white/20 transition-all gap-4">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex flex-col items-center justify-center text-primary">
                      <span className="text-[10px] font-bold uppercase leading-none">Oct</span>
                      <span className="text-lg font-bold leading-none">24</span>
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-semibold">{meeting.title}</h4>
                      <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                        <span className="flex items-center">
                          <User className="w-3 h-3 mr-1" />
                          {meeting.prospect}
                        </span>
                        <span className="flex items-center">
                          <Clock className="w-3 h-3 mr-1" />
                          {meeting.time} ({meeting.duration})
                        </span>
                        <span className="flex items-center">
                          <Video className="w-3 h-3 mr-1" />
                          {meeting.type}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="bg-blue-500/10 text-blue-500 border-blue-500/20">
                      {meeting.status}
                    </Badge>
                    <Button size="sm" className="bg-primary/20 hover:bg-primary/30 text-primary border border-primary/20 h-8">
                      Join
                      <ExternalLink className="w-3 h-3 ml-1.5" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/5 border-white/10">
          <CardHeader>
            <CardTitle>Calendar Sync</CardTitle>
            <CardDescription>Connected accounts</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded bg-white flex items-center justify-center overflow-hidden p-1.5">
                  <img src="https://www.gstatic.com/images/branding/product/2x/calendar_2020q4_48dp.png" alt="Google" />
                </div>
                <div>
                  <p className="text-sm font-medium">Google Calendar</p>
                  <p className="text-xs text-muted-foreground">john@agency.com</p>
                </div>
              </div>
              <Badge className="bg-emerald-500/10 text-emerald-500 border-emerald-500/20">Connected</Badge>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/10 opacity-50">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded bg-white flex items-center justify-center overflow-hidden p-1.5">
                  <img src="https://upload.wikimedia.org/wikipedia/commons/d/df/Microsoft_Office_Outlook_%282018%E2%80%93present%29.svg" alt="Outlook" />
                </div>
                <div>
                  <p className="text-sm font-medium">Outlook</p>
                  <p className="text-xs text-muted-foreground">Not connected</p>
                </div>
              </div>
              <Button variant="ghost" size="sm" className="h-7 text-xs">Connect</Button>
            </div>
            <div className="pt-4 border-t border-white/5">
              <p className="text-xs text-muted-foreground mb-4">
                Sync your calendar to automatically track booked calls and block time for demos.
              </p>
              <Button variant="outline" className="w-full bg-white/5 border-white/10 hover:bg-white/10">
                <Settings className="w-4 h-4 mr-2" />
                Calendar Settings
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Settings, 
  User, 
  Lock, 
  Bell, 
  Cpu, 
  Globe, 
  Mail, 
  Key,
  Save,
  Zap
} from "lucide-react";

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Settings</h2>
        <p className="text-muted-foreground">
          Configure your agency profile, AI models, and integrations.
        </p>
      </div>

      <Tabs defaultValue="general" className="space-y-6">
        <TabsList className="bg-white/5 border border-white/10 p-1">
          <TabsTrigger value="general" className="data-[state=active]:bg-white/10">General</TabsTrigger>
          <TabsTrigger value="ai" className="data-[state=active]:bg-white/10">AI & Models</TabsTrigger>
          <TabsTrigger value="integrations" className="data-[state=active]:bg-white/10">Integrations</TabsTrigger>
          <TabsTrigger value="billing" className="data-[state=active]:bg-white/10">Billing</TabsTrigger>
        </TabsList>

        <TabsContent value="general" className="space-y-6 outline-none">
          <div className="grid gap-6 md:grid-cols-2">
            <Card className="bg-white/5 border-white/10">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="w-4 h-4" />
                  Agency Profile
                </CardTitle>
                <CardDescription>Update your agency information.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Agency Name</label>
                  <Input defaultValue="Modern Web Solutions" className="bg-white/5 border-white/10" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Contact Email</label>
                  <Input defaultValue="john@agency.com" className="bg-white/5 border-white/10" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Default Website Theme</label>
                  <Input defaultValue="Clean & Modern" className="bg-white/5 border-white/10" />
                </div>
                <Button className="w-full">Save Changes</Button>
              </CardContent>
            </Card>

            <Card className="bg-white/5 border-white/10">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Lock className="w-4 h-4" />
                  Security
                </CardTitle>
                <CardDescription>Manage your password and authentication.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Current Password</label>
                  <Input type="password" placeholder="••••••••" className="bg-white/5 border-white/10" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">New Password</label>
                  <Input type="password" placeholder="••••••••" className="bg-white/5 border-white/10" />
                </div>
                <div className="flex items-center justify-between pt-2">
                  <div className="space-y-0.5">
                    <p className="text-sm font-medium">Two-Factor Auth</p>
                    <p className="text-xs text-muted-foreground">Extra security for your account.</p>
                  </div>
                  <Button variant="outline" size="sm" className="bg-white/5 border-white/10">Enable</Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="ai" className="space-y-6 outline-none">
          <Card className="bg-white/5 border-white/10">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Cpu className="w-4 h-4" />
                AI Model Configuration
              </CardTitle>
              <CardDescription>Configure which AI models to use for website generation and email drafting.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-6 md:grid-cols-2">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Website Generation Model</label>
                  <div className="flex gap-2">
                    <Button variant="secondary" className="flex-1 bg-primary/10 text-primary border border-primary/20">
                      GPT-4o (Standard)
                    </Button>
                    <Button variant="ghost" className="flex-1 bg-white/5 border border-white/10">
                      Claude 3.5 Sonnet
                    </Button>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Email Drafting Model</label>
                  <div className="flex gap-2">
                    <Button variant="secondary" className="flex-1 bg-primary/10 text-primary border border-primary/20">
                      GPT-4o mini
                    </Button>
                    <Button variant="ghost" className="flex-1 bg-white/5 border border-white/10">
                      GPT-4o
                    </Button>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium flex items-center gap-2">
                    <Key className="w-4 h-4" />
                    Custom OpenAI API Key
                  </label>
                  <Badge variant="outline" className="bg-emerald-500/10 text-emerald-500 border-emerald-500/20">Active</Badge>
                </div>
                <Input type="password" value="sk-proj-••••••••••••••••" className="bg-white/5 border-white/10" />
                <p className="text-xs text-muted-foreground">Using your own key will bypass platform generation limits.</p>
              </div>

              <div className="pt-4 flex items-center justify-between border-t border-white/5">
                <div className="flex items-center gap-2 text-primary">
                  <Zap className="w-4 h-4 fill-current" />
                  <span className="text-sm font-medium">Turbo Mode Enabled</span>
                </div>
                <Button className="bg-primary hover:bg-primary/90">
                  <Save className="w-4 h-4 mr-2" />
                  Save AI Config
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="integrations" className="space-y-6 outline-none">
          <div className="grid gap-4">
            {[
              { name: "Google Maps API", description: "Used for lead scraping and business data.", status: "Connected", icon: Globe },
              { name: "Resend", description: "Transactional email delivery for outreach.", status: "Connected", icon: Mail },
              { name: "Twilio/WhatsApp", description: "Real-time alerts for meeting bookings.", status: "Not Connected", icon: Zap },
            ].map((integration, i) => (
              <Card key={i} className="bg-white/5 border-white/10">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="p-2 rounded-lg bg-white/5 border border-white/10">
                        <integration.icon className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium">{integration.name}</p>
                        <p className="text-xs text-muted-foreground">{integration.description}</p>
                      </div>
                    </div>
                    <Button variant={integration.status === "Connected" ? "outline" : "default"} size="sm" className={integration.status === "Connected" ? "bg-white/5 border-white/10" : ""}>
                      {integration.status === "Connected" ? "Configure" : "Connect"}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

"use client";

import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Globe, 
  Eye, 
  Copy, 
  Send, 
  MoreVertical,
  MousePointer2,
  Share2
} from "lucide-react";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import { motion } from "framer-motion";

const projects = [
  {
    id: "1",
    name: "Joe's Italian Pizza",
    url: "joes-pizza.demo.agencyos.ai",
    status: "Published",
    views: 12,
    clicks: 3,
    lastModified: "2h ago",
    preview: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800&auto=format&fit=crop&q=60",
  },
  {
    id: "2",
    name: "Bright Smiles Dental",
    url: "bright-smiles.demo.agencyos.ai",
    status: "Draft",
    views: 0,
    clicks: 0,
    lastModified: "1d ago",
    preview: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=800&auto=format&fit=crop&q=60",
  },
  {
    id: "3",
    name: "Apex Fitness Gym",
    url: "apex-fitness.demo.agencyos.ai",
    status: "Published",
    views: 45,
    clicks: 8,
    lastModified: "3h ago",
    preview: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&auto=format&fit=crop&q=60",
  },
  {
    id: "4",
    name: "Coastal Cafe",
    url: "coastal-cafe.demo.agencyos.ai",
    status: "Published",
    views: 89,
    clicks: 14,
    lastModified: "5h ago",
    preview: "https://images.unsplash.com/photo-1501339819302-ee4b69939795?w=800&auto=format&fit=crop&q=60",
  },
];

export default function ProjectsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Website Projects</h2>
          <p className="text-muted-foreground">
            Manage AI-generated website demos for your prospects.
          </p>
        </div>
        <Button className="bg-primary hover:bg-primary/90">
          <Globe className="w-4 h-4 mr-2" />
          Create Demo
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="group overflow-hidden bg-white/5 border-white/10 hover:border-white/20 transition-all duration-300">
              <div className="relative h-48 overflow-hidden">
                <img
                  src={project.preview}
                  alt={project.name}
                  className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                  <Button size="sm" variant="secondary" className="h-9">
                    <Eye className="w-4 h-4 mr-2" />
                    Preview
                  </Button>
                  <Button size="sm" variant="outline" className="h-9 bg-white/10 border-white/20">
                    <Copy className="w-4 h-4 mr-2" />
                    Link
                  </Button>
                </div>
                <div className="absolute top-3 left-3">
                  <Badge className={project.status === "Published" ? "bg-emerald-500" : "bg-zinc-500"}>
                    {project.status}
                  </Badge>
                </div>
              </div>
              <CardHeader className="p-4">
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <CardTitle className="text-lg leading-none">{project.name}</CardTitle>
                    <CardDescription className="text-xs truncate max-w-[200px]">
                      {project.url}
                    </CardDescription>
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-8 w-8 -mr-2">
                        <MoreVertical className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="bg-zinc-900 border-white/10">
                      <DropdownMenuItem className="focus:bg-white/5">Edit Site</DropdownMenuItem>
                      <DropdownMenuItem className="focus:bg-white/5">Duplicate</DropdownMenuItem>
                      <DropdownMenuItem className="focus:bg-white/5">Share Link</DropdownMenuItem>
                      <DropdownMenuItem className="focus:bg-white/5 text-red-500">Delete</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </CardHeader>
              <CardContent className="px-4 pb-4 pt-0">
                <div className="grid grid-cols-2 gap-4 mt-2">
                  <div className="space-y-1">
                    <p className="text-[10px] uppercase text-muted-foreground font-semibold tracking-wider">Views</p>
                    <div className="flex items-center text-sm font-medium">
                      <Eye className="w-3.5 h-3.5 mr-1.5 text-blue-500" />
                      {project.views}
                    </div>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[10px] uppercase text-muted-foreground font-semibold tracking-wider">Clicks</p>
                    <div className="flex items-center text-sm font-medium">
                      <MousePointer2 className="w-3.5 h-3.5 mr-1.5 text-emerald-500" />
                      {project.clicks}
                    </div>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="p-4 pt-0 border-t border-white/5 flex items-center justify-between text-xs text-muted-foreground">
                <span className="flex items-center italic">
                  Modified {project.lastModified}
                </span>
                <Button variant="ghost" size="sm" className="h-7 px-2 hover:bg-white/5 text-primary">
                  <Send className="w-3 h-3 mr-1.5" />
                  Send Demo
                </Button>
              </CardFooter>
            </Card>
          </motion.div>
        ))}
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: projects.length * 0.1 }}
        >
          <Card className="h-full border-dashed border-white/10 bg-transparent hover:bg-white/5 hover:border-white/20 transition-all cursor-pointer flex flex-col items-center justify-center p-8 min-h-[350px]">
            <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-4">
              <Plus className="w-6 h-6 text-muted-foreground" />
            </div>
            <p className="font-medium text-muted-foreground">Create New Demo</p>
            <p className="text-xs text-muted-foreground/60 text-center mt-2">
              Start generating a personalized website for your next lead.
            </p>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}

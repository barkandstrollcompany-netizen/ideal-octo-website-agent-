"use client";

import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Search, 
  Filter, 
  MoreHorizontal, 
  Download, 
  Plus, 
  ExternalLink,
  CheckCircle2,
  Clock,
  AlertCircle
} from "lucide-react";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";

const leads = [
  {
    id: "1",
    business: "Joe's Italian Pizza",
    website: "joespizza.com",
    score: "Bad",
    status: "Demo Generated",
    lastContact: "2h ago",
    email: "joe@joespizza.com",
  },
  {
    id: "2",
    business: "Smith & Associates",
    website: "None",
    score: "Critical",
    status: "Crawl Complete",
    lastContact: "1d ago",
    email: "contact@smithlaw.com",
  },
  {
    id: "3",
    business: "Bright Smiles Dental",
    website: "brightsmiles.net",
    score: "Poor",
    status: "Sequence Active",
    lastContact: "4h ago",
    email: "info@brightsmiles.net",
  },
  {
    id: "4",
    business: "Coastal Cafe",
    website: "coastalcafe.me",
    score: "Average",
    status: "Meeting Booked",
    lastContact: "3h ago",
    email: "hello@coastalcafe.me",
  },
  {
    id: "5",
    business: "Apex Fitness Gym",
    website: "None",
    score: "Critical",
    status: "Pending Demo",
    lastContact: "6h ago",
    email: "owner@apexfitness.com",
  },
];

const getScoreColor = (score: string) => {
  switch (score) {
    case "Critical": return "bg-red-500/10 text-red-500 border-red-500/20";
    case "Bad": return "bg-orange-500/10 text-orange-500 border-orange-500/20";
    case "Poor": return "bg-amber-500/10 text-amber-500 border-amber-500/20";
    default: return "bg-emerald-500/10 text-emerald-500 border-emerald-500/20";
  }
};

const getStatusIcon = (status: string) => {
  switch (status) {
    case "Meeting Booked": return <CheckCircle2 className="w-3.5 h-3.5 mr-1.5 text-emerald-500" />;
    case "Sequence Active": return <Clock className="w-3.5 h-3.5 mr-1.5 text-blue-500" />;
    case "Pending Demo": return <AlertCircle className="w-3.5 h-3.5 mr-1.5 text-amber-500" />;
    default: return null;
  }
};

export default function LeadsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Leads</h2>
          <p className="text-muted-foreground">
            Manage and track your high-intent prospects.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" className="bg-white/5 border-white/10 hover:bg-white/10">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
          <Button className="bg-primary hover:bg-primary/90">
            <Plus className="w-4 h-4 mr-2" />
            Add Lead
          </Button>
        </div>
      </div>

      <Card className="bg-white/5 border-white/10">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div className="relative w-full max-w-sm">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by business or domain..."
                className="pl-9 bg-white/5 border-white/10"
              />
            </div>
            <Button variant="ghost" size="sm" className="hover:bg-white/5">
              <Filter className="w-4 h-4 mr-2" />
              Filter
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader className="hover:bg-transparent">
              <TableRow className="border-white/5 hover:bg-white/5 transition-colors">
                <TableHead>Business Name</TableHead>
                <TableHead>Website Score</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Last Activity</TableHead>
                <TableHead className="text-right"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {leads.map((lead) => (
                <TableRow key={lead.id} className="border-white/5 hover:bg-white/5 transition-colors">
                  <TableCell>
                    <div className="flex flex-col">
                      <span className="font-medium">{lead.business}</span>
                      <span className="text-xs text-muted-foreground flex items-center">
                        {lead.website}
                        {lead.website !== "None" && <ExternalLink className="w-3 h-3 ml-1 opacity-50" />}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className={getScoreColor(lead.score)}>
                      {lead.score}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center text-sm">
                      {getStatusIcon(lead.status)}
                      {lead.status}
                    </div>
                  </TableCell>
                  <TableCell className="text-muted-foreground text-sm">
                    {lead.email}
                  </TableCell>
                  <TableCell className="text-muted-foreground text-sm">
                    {lead.lastContact}
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-white/10">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="bg-zinc-900 border-white/10">
                        <DropdownMenuItem className="focus:bg-white/5">View Demo</DropdownMenuItem>
                        <DropdownMenuItem className="focus:bg-white/5">Send Email</DropdownMenuItem>
                        <DropdownMenuItem className="focus:bg-white/5 text-red-500">Delete</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}

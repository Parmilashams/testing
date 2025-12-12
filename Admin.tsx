import { useState } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";
import { FileText, CheckCircle, XCircle, Users, ShoppingBag, TrendingUp } from "lucide-react";

// Mock data for recipients
const mockRecipients = [
  {
    id: "1",
    name: "Community Food Bank",
    type: "Charity",
    email: "contact@communityfoodbank.org",
    phone: "+1 234-567-9001",
    location: "Downtown, City",
    joinedDate: "2023-12-01",
    totalRequests: 45,
    claimedDonations: 38,
    status: "Active",
  },
  {
    id: "2",
    name: "Hope Shelter",
    type: "Nonprofit",
    email: "info@hopeshelter.org",
    phone: "+1 234-567-9002",
    location: "East Side, City",
    joinedDate: "2023-11-15",
    totalRequests: 62,
    claimedDonations: 55,
    status: "Active",
  },
  {
    id: "3",
    name: "Sarah Johnson",
    type: "Individual",
    email: "sarah.j@email.com",
    phone: "+1 234-567-9003",
    location: "West End, City",
    joinedDate: "2024-01-10",
    totalRequests: 12,
    claimedDonations: 10,
    status: "Active",
  },
];

// Mock data for pending donor registrations
const mockPendingDonors = [
  {
    id: "1",
    organizationName: "Green Market",
    type: "Grocery",
    contactName: "John Smith",
    email: "john@greenmarket.com",
    phone: "+1 234-567-8901",
    address: "123 Main St, City",
    submittedDate: "2024-01-15",
    status: "Pending",
    documents: {
      businessLicense: "/placeholder.svg",
      idDocument: "/placeholder.svg",
    },
  },
  {
    id: "2",
    organizationName: "Bella's Bakery",
    type: "Restaurant",
    contactName: "Maria Bella",
    email: "maria@bellasbakery.com",
    phone: "+1 234-567-8902",
    address: "456 Oak Ave, City",
    submittedDate: "2024-01-16",
    status: "Pending",
    documents: {
      businessLicense: "/placeholder.svg",
      idDocument: "/placeholder.svg",
    },
  },
  {
    id: "3",
    organizationName: "Smith Family",
    type: "Household",
    contactName: "Sarah Smith",
    email: "sarah@email.com",
    phone: "+1 234-567-8903",
    address: "789 Pine Rd, City",
    submittedDate: "2024-01-17",
    status: "Pending",
    documents: {
      idDocument: "/placeholder.svg",
    },
  },
];

type TabType = "pending" | "donors" | "recipients" | "reports";

export default function Admin() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<TabType>("pending");
  const [donors] = useState(mockPendingDonors);
  const [recipients] = useState(mockRecipients);

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-background to-muted/20">
      <Header />
      
      <main className="flex-1 container py-8">
        {/* Admin Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Admin Dashboard</h1>
            <p className="text-muted-foreground">
              {activeTab === "pending" && "Review and manage donor applications"}
              {activeTab === "donors" && "Manage active donors"}
              {activeTab === "recipients" && "View and manage recipients"}
              {activeTab === "reports" && "View platform reports and analytics"}
            </p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex gap-2 mb-6 border-b">
          <Button
            variant="ghost"
            className={activeTab === "pending" ? "border-b-2 border-primary rounded-none" : "text-muted-foreground rounded-none"}
            onClick={() => setActiveTab("pending")}
          >
            Pending approvals
          </Button>
          <Button
            variant="ghost"
            className={activeTab === "donors" ? "border-b-2 border-primary rounded-none" : "text-muted-foreground rounded-none"}
            onClick={() => setActiveTab("donors")}
          >
            Active donors
          </Button>
          <Button
            variant="ghost"
            className={activeTab === "recipients" ? "border-b-2 border-primary rounded-none" : "text-muted-foreground rounded-none"}
            onClick={() => setActiveTab("recipients")}
          >
            Recipients
          </Button>
          <Button
            variant="ghost"
            className={activeTab === "reports" ? "border-b-2 border-primary rounded-none" : "text-muted-foreground rounded-none"}
            onClick={() => setActiveTab("reports")}
          >
            Reports
          </Button>
        </div>

        {/* Pending Registrations Table */}
        {activeTab === "pending" && (
          <div className="bg-card rounded-lg border shadow-sm">
          <div className="p-6 border-b">
            <h2 className="text-xl font-semibold">Pending donor registrations</h2>
            <p className="text-sm text-muted-foreground mt-1">
              {donors.length} applications awaiting review
            </p>
          </div>

          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Organization name</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Contact</TableHead>
                <TableHead>Submitted date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {donors.map((donor) => (
                <TableRow 
                  key={donor.id}
                  className="cursor-pointer hover:bg-muted/50"
                  onClick={() => navigate(`/admin/review/${donor.id}`)}
                >
                  <TableCell className="font-medium">{donor.organizationName}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{donor.type}</Badge>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm">
                      <div>{donor.contactName}</div>
                      <div className="text-muted-foreground">{donor.email}</div>
                    </div>
                  </TableCell>
                  <TableCell>{new Date(donor.submittedDate).toLocaleDateString()}</TableCell>
                  <TableCell>
                    <Badge variant="secondary">{donor.status}</Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex gap-2 justify-end" onClick={(e) => e.stopPropagation()}>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => navigate(`/admin/review/${donor.id}`)}
                      >
                        <FileText className="h-4 w-4 mr-1" />
                        View docs
                      </Button>
                      <Button
                        size="sm"
                        variant="default"
                        onClick={() => navigate(`/admin/review/${donor.id}`)}
                      >
                        <CheckCircle className="h-4 w-4 mr-1" />
                        Review
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          {donors.length === 0 && (
            <div className="p-12 text-center text-muted-foreground">
              <FileText className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>No pending applications</p>
            </div>
          )}
          </div>
        )}

        {/* Recipients Dashboard Tab */}
        {activeTab === "recipients" && (
          <div className="space-y-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Recipients</CardTitle>
                  <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{recipients.length}</div>
                  <p className="text-xs text-muted-foreground">Active users</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Requests</CardTitle>
                  <ShoppingBag className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    {recipients.reduce((sum, r) => sum + r.totalRequests, 0)}
                  </div>
                  <p className="text-xs text-muted-foreground">All time</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Success Rate</CardTitle>
                  <TrendingUp className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    {Math.round(
                      (recipients.reduce((sum, r) => sum + r.claimedDonations, 0) /
                        recipients.reduce((sum, r) => sum + r.totalRequests, 0)) *
                        100
                    )}%
                  </div>
                  <p className="text-xs text-muted-foreground">Claimed donations</p>
                </CardContent>
              </Card>
            </div>

            {/* Recipients Table */}
            <div className="bg-card rounded-lg border shadow-sm">
              <div className="p-6 border-b">
                <h2 className="text-xl font-semibold">All Recipients</h2>
                <p className="text-sm text-muted-foreground mt-1">
                  {recipients.length} registered recipients
                </p>
              </div>

              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name / Organization</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Contact</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead>Activity</TableHead>
                    <TableHead>Joined</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {recipients.map((recipient) => (
                    <TableRow key={recipient.id} className="cursor-pointer hover:bg-muted/50">
                      <TableCell className="font-medium">{recipient.name}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{recipient.type}</Badge>
                      </TableCell>
                      <TableCell>
                        <div className="text-sm">
                          <div className="text-muted-foreground">{recipient.email}</div>
                          <div className="text-muted-foreground">{recipient.phone}</div>
                        </div>
                      </TableCell>
                      <TableCell>{recipient.location}</TableCell>
                      <TableCell>
                        <div className="text-sm">
                          <div>{recipient.totalRequests} requests</div>
                          <div className="text-success">{recipient.claimedDonations} claimed</div>
                        </div>
                      </TableCell>
                      <TableCell>{new Date(recipient.joinedDate).toLocaleDateString()}</TableCell>
                      <TableCell>
                        <Badge variant="default">{recipient.status}</Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>
        )}

        {/* Active Donors Tab - Placeholder */}
        {activeTab === "donors" && (
          <div className="bg-card rounded-lg border shadow-sm p-12 text-center">
            <Users className="h-12 w-12 mx-auto mb-4 opacity-50 text-muted-foreground" />
            <h3 className="text-lg font-semibold mb-2">Active Donors</h3>
            <p className="text-muted-foreground">View and manage all approved donors</p>
          </div>
        )}

        {/* Reports Tab - Placeholder */}
        {activeTab === "reports" && (
          <div className="bg-card rounded-lg border shadow-sm p-12 text-center">
            <TrendingUp className="h-12 w-12 mx-auto mb-4 opacity-50 text-muted-foreground" />
            <h3 className="text-lg font-semibold mb-2">Reports & Analytics</h3>
            <p className="text-muted-foreground">View platform statistics and insights</p>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

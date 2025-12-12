import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ArrowLeft, CheckCircle, XCircle, ExternalLink } from "lucide-react";
import { toast } from "sonner";

// Mock data (same as Admin.tsx - in real app, this would come from backend)
const mockDonorData = {
  "1": {
    id: "1",
    organizationName: "Green Market",
    type: "Grocery",
    contactName: "John Smith",
    email: "john@greenmarket.com",
    phone: "+1 234-567-8901",
    address: "123 Main St, City, State 12345",
    submittedDate: "2024-01-15",
    documents: {
      businessLicense: "/placeholder.svg",
      idDocument: "/placeholder.svg",
    },
  },
  "2": {
    id: "2",
    organizationName: "Bella's Bakery",
    type: "Restaurant",
    contactName: "Maria Bella",
    email: "maria@bellasbakery.com",
    phone: "+1 234-567-8902",
    address: "456 Oak Ave, City, State 12345",
    submittedDate: "2024-01-16",
    documents: {
      businessLicense: "/placeholder.svg",
      idDocument: "/placeholder.svg",
    },
  },
  "3": {
    id: "3",
    organizationName: "Smith Family",
    type: "Household",
    contactName: "Sarah Smith",
    email: "sarah@email.com",
    phone: "+1 234-567-8903",
    address: "789 Pine Rd, City, State 12345",
    submittedDate: "2024-01-17",
    documents: {
      idDocument: "/placeholder.svg",
    },
  },
};

export default function AdminReviewDonor() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [showRejectInput, setShowRejectInput] = useState(false);
  const [rejectionReason, setRejectionReason] = useState("");
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [actionType, setActionType] = useState<"approve" | "reject">("approve");

  const donor = mockDonorData[id as keyof typeof mockDonorData];

  if (!donor) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Donor not found</h2>
          <Button onClick={() => navigate("/admin")}>Back to dashboard</Button>
        </div>
      </div>
    );
  }

  const handleApprove = () => {
    setActionType("approve");
    setShowConfirmDialog(true);
  };

  const handleReject = () => {
    if (!showRejectInput) {
      setShowRejectInput(true);
      return;
    }
    
    if (!rejectionReason.trim()) {
      toast.error("Please provide a reason for rejection");
      return;
    }
    
    setActionType("reject");
    setShowConfirmDialog(true);
  };

  const confirmAction = () => {
    if (actionType === "approve") {
      toast.success("Donor approved. They can now create food donation listings.");
    } else {
      toast.success("Donor rejected. They'll receive an email with your reason.");
    }
    setShowConfirmDialog(false);
    setTimeout(() => navigate("/admin"), 1500);
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-background to-muted/20">
      <Header />
      
      <main className="flex-1 container py-8 max-w-5xl">
        {/* Back button */}
        <Button
          variant="ghost"
          onClick={() => navigate("/admin")}
          className="mb-6"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to dashboard
        </Button>

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Review donor application</h1>
          <p className="text-muted-foreground">
            Submitted on {new Date(donor.submittedDate).toLocaleDateString()}
          </p>
        </div>

        {/* Donor Information */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Donor Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="text-sm font-medium text-muted-foreground">Organization Name</label>
                <p className="text-lg font-semibold mt-1">{donor.organizationName}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-muted-foreground">Type</label>
                <div className="mt-1">
                  <Badge variant="outline" className="text-sm">{donor.type}</Badge>
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-muted-foreground">Contact Name</label>
                <p className="mt-1">{donor.contactName}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-muted-foreground">Email</label>
                <p className="mt-1">{donor.email}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-muted-foreground">Phone</label>
                <p className="mt-1">{donor.phone}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-muted-foreground">Address</label>
                <p className="mt-1">{donor.address}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Documents Section */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Submitted Documents</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              {'businessLicense' in donor.documents && donor.documents.businessLicense && (
                <div className="border rounded-lg p-4">
                  <img
                    src={donor.documents.businessLicense}
                    alt="Business License"
                    className="w-full h-48 object-cover rounded mb-3"
                  />
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Business License</span>
                    <Button size="sm" variant="outline">
                      <ExternalLink className="h-4 w-4 mr-1" />
                      Open full screen
                    </Button>
                  </div>
                </div>
              )}
              {donor.documents.idDocument && (
                <div className="border rounded-lg p-4">
                  <img
                    src={donor.documents.idDocument}
                    alt="ID Document"
                    className="w-full h-48 object-cover rounded mb-3"
                  />
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">ID Document</span>
                    <Button size="sm" variant="outline">
                      <ExternalLink className="h-4 w-4 mr-1" />
                      Open full screen
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Decision Area */}
        <Card>
          <CardHeader>
            <CardTitle>Application Decision</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex gap-3">
              <Button
                size="lg"
                onClick={handleApprove}
                className="flex-1"
              >
                <CheckCircle className="h-5 w-5 mr-2" />
                Approve donor
              </Button>
              <Button
                size="lg"
                variant="destructive"
                onClick={handleReject}
                className="flex-1"
              >
                <XCircle className="h-5 w-5 mr-2" />
                Reject donor
              </Button>
            </div>

            {showRejectInput && (
              <div className="space-y-2 pt-4 border-t">
                <label className="text-sm font-medium">Reason for rejection</label>
                <Textarea
                  placeholder="Please provide a detailed reason for rejecting this application..."
                  value={rejectionReason}
                  onChange={(e) => setRejectionReason(e.target.value)}
                  rows={4}
                />
                <p className="text-sm text-muted-foreground">
                  The donor will receive this message via email.
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </main>

      {/* Confirmation Dialog */}
      <Dialog open={showConfirmDialog} onOpenChange={setShowConfirmDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {actionType === "approve" ? "Approve Donor?" : "Reject Donor?"}
            </DialogTitle>
            <DialogDescription>
              {actionType === "approve"
                ? `Are you sure you want to approve ${donor.organizationName}? They will be able to create food donation listings immediately.`
                : `Are you sure you want to reject ${donor.organizationName}? They will receive an email with your rejection reason.`}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowConfirmDialog(false)}>
              Cancel
            </Button>
            <Button
              variant={actionType === "approve" ? "default" : "destructive"}
              onClick={confirmAction}
            >
              {actionType === "approve" ? "Approve" : "Reject"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Footer />
    </div>
  );
}

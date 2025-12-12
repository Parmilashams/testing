import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Header } from "@/components/Header";
import { Link, useSearchParams } from "react-router-dom";
import { ShoppingBag, Users } from "lucide-react";
import { toast } from "sonner";

export default function Signup() {
  const [searchParams] = useSearchParams();
  const initialRole = searchParams.get("role") || "";
  const [selectedRole, setSelectedRole] = useState<string>(initialRole);
  const [submitted, setSubmitted] = useState(false);

  const handleDonorSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    toast.success("Application submitted for verification");
  };

  const handleRecipientSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Account created successfully");
  };

  if (!selectedRole) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <div className="flex-1 flex items-center justify-center p-6 bg-muted/50">
          <div className="w-full max-w-4xl space-y-8">
            <div className="text-center space-y-2">
              <h1 className="text-3xl font-bold">Create your account</h1>
              <p className="text-muted-foreground">Choose your role to get started</p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <Card 
                className="cursor-pointer hover:border-primary transition-all hover:shadow-lg"
                onClick={() => setSelectedRole("donor")}
              >
                <CardHeader>
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <ShoppingBag className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle>Business / Household Donor</CardTitle>
                  <CardDescription>
                    Post surplus food with photos, expiry date, and pickup window
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button className="w-full">Continue as Donor</Button>
                </CardContent>
              </Card>

              <Card 
                className="cursor-pointer hover:border-primary transition-all hover:shadow-lg"
                onClick={() => setSelectedRole("recipient")}
              >
                <CardHeader>
                  <div className="h-12 w-12 rounded-lg bg-secondary/10 flex items-center justify-center mb-4">
                    <Users className="h-6 w-6 text-secondary" />
                  </div>
                  <CardTitle>Charity / Individual Recipient</CardTitle>
                  <CardDescription>
                    Find and request available food donations near you
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button variant="secondary" className="w-full">Continue as Recipient</Button>
                </CardContent>
              </Card>
            </div>

            <p className="text-center text-sm text-muted-foreground">
              Already have an account?{" "}
              <Link to="/login" className="text-primary hover:underline font-medium">
                Log in
              </Link>
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (selectedRole === "donor") {
    if (submitted) {
      return (
        <div className="min-h-screen flex flex-col">
          <Header />
          <div className="flex-1 flex items-center justify-center p-6">
            <Card className="w-full max-w-md">
              <CardHeader className="text-center">
                <div className="mx-auto h-12 w-12 rounded-full bg-success/10 flex items-center justify-center mb-4">
                  <ShoppingBag className="h-6 w-6 text-success" />
                </div>
                <CardTitle>Your application was submitted</CardTitle>
                <CardDescription>
                  Our team will verify your documents. You'll receive an email when your account is approved.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild className="w-full">
                  <Link to="/">Return to homepage</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      );
    }

    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <div className="flex-1 flex items-center justify-center p-6 bg-muted/50">
          <Card className="w-full max-w-2xl">
            <CardHeader>
              <CardTitle>Donor Registration</CardTitle>
              <CardDescription>
                Complete this form to start donating surplus food
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleDonorSubmit} className="space-y-6">
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="org-type">Organization Type *</Label>
                    <Select required>
                      <SelectTrigger id="org-type">
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="restaurant">Restaurant</SelectItem>
                        <SelectItem value="grocery">Grocery Store</SelectItem>
                        <SelectItem value="household">Household</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="org-name">Organization Name</Label>
                    <Input id="org-name" placeholder="For businesses" />
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="full-name">Full Name *</Label>
                      <Input id="full-name" required />
                    </div>
                    <div>
                      <Label htmlFor="email">Email *</Label>
                      <Input id="email" type="email" required />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="phone">Phone Number *</Label>
                      <Input id="phone" type="tel" required />
                    </div>
                    <div>
                      <Label htmlFor="password">Password *</Label>
                      <Input id="password" type="password" required />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="address">Pickup Address *</Label>
                    <Input id="address" required />
                  </div>

                  <div>
                    <Label htmlFor="documents">Upload Documents (ID / Business License) *</Label>
                    <Input id="documents" type="file" required className="cursor-pointer" />
                    <p className="text-xs text-muted-foreground mt-1">
                      Upload your ID or business registration documents for verification
                    </p>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Checkbox id="terms" required />
                    <Label htmlFor="terms" className="text-sm cursor-pointer">
                      I agree to the terms and food safety guidelines *
                    </Label>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Button type="button" variant="outline" onClick={() => setSelectedRole("")} className="flex-1">
                    Back
                  </Button>
                  <Button type="submit" className="flex-1">
                    Submit for Verification
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <div className="flex-1 flex items-center justify-center p-6 bg-muted/50">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle>Recipient Registration</CardTitle>
            <CardDescription>Create your account to start browsing donations</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleRecipientSubmit} className="space-y-4">
              <div>
                <Label htmlFor="role-type">Role Type *</Label>
                <Select required>
                  <SelectTrigger id="role-type">
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="charity">Charity / Nonprofit</SelectItem>
                    <SelectItem value="individual">Individual / Family</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="name">Name / Organization Name *</Label>
                <Input id="name" required />
              </div>

              <div>
                <Label htmlFor="email">Email *</Label>
                <Input id="email" type="email" required />
              </div>

              <div>
                <Label htmlFor="password">Password *</Label>
                <Input id="password" type="password" required />
              </div>

              <div>
                <Label htmlFor="location">Location (City / Postal Code) *</Label>
                <Input id="location" required />
              </div>

              <div className="flex gap-3 pt-2">
                <Button type="button" variant="outline" onClick={() => setSelectedRole("")} className="flex-1">
                  Back
                </Button>
                <Button type="submit" variant="secondary" className="flex-1">
                  Create Account
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

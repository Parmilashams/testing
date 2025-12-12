import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Search, MapPin, Calendar, Package, AlertCircle } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const mockDonations = [
  {
    id: 1,
    title: "Fresh vegetables box",
    donor: "Green Market",
    donorType: "Grocery Store",
    category: "Fresh produce",
    quantity: "15 boxes",
    expiryDate: "Today",
    location: "2 km away",
    image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400&h=300&fit=crop",
    tags: ["Vegetarian", "Expiring today"],
    description: "Fresh seasonal vegetables including carrots, lettuce, tomatoes, and peppers. Keep refrigerated. Suitable for same-day distribution."
  },
  {
    id: 2,
    title: "Bakery surplus",
    donor: "Bella's Bakery",
    donorType: "Restaurant",
    category: "Bakery",
    quantity: "20 loaves",
    expiryDate: "Tomorrow",
    location: "5 km away",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=300&fit=crop",
    tags: ["Vegetarian"],
    description: "Assorted bread and pastries from today's production. Best consumed within 24 hours."
  },
  {
    id: 3,
    title: "Cooked meals ready",
    donor: "Community Kitchen",
    donorType: "Restaurant",
    category: "Cooked meals",
    quantity: "30 portions",
    expiryDate: "Today",
    location: "1 km away",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop",
    tags: ["Halal", "Expiring today"],
    description: "Hot prepared meals including rice, vegetables, and protein. Must be picked up within 2 hours."
  },
  {
    id: 4,
    title: "Canned goods assortment",
    donor: "SuperMart",
    donorType: "Grocery Store",
    category: "Canned goods",
    quantity: "50 items",
    expiryDate: "3 months",
    location: "8 km away",
    image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400&h=300&fit=crop",
    tags: ["Vegetarian"],
    description: "Variety of canned vegetables, beans, and soups. Long shelf life."
  }
];

export default function Recipient() {
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [distanceFilter, setDistanceFilter] = useState("all");
  const [selectedDonation, setSelectedDonation] = useState<typeof mockDonations[0] | null>(null);
  const [requestQuantity, setRequestQuantity] = useState("");
  const [requestMessage, setRequestMessage] = useState("");
  const { toast } = useToast();

  const filteredDonations = mockDonations.filter(donation => {
    const matchesSearch = donation.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         donation.donor.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = categoryFilter === "all" || donation.category === categoryFilter;
    const matchesDistance = distanceFilter === "all" || 
                           (distanceFilter === "5" && parseInt(donation.location) <= 5) ||
                           (distanceFilter === "10" && parseInt(donation.location) <= 10) ||
                           (distanceFilter === "25" && parseInt(donation.location) <= 25);
    
    return matchesSearch && matchesCategory && matchesDistance;
  });

  const handleRequest = () => {
    toast({
      title: "Request sent!",
      description: "The donor will review your request. We'll notify you by email when it's confirmed.",
    });
    setSelectedDonation(null);
    setRequestQuantity("");
    setRequestMessage("");
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary/5 to-secondary/5 py-12 border-b">
          <div className="container">
            <h1 className="text-4xl font-bold mb-4">Browse Available Donations</h1>
            <p className="text-lg text-muted-foreground max-w-2xl">
              Find and request food donations from local businesses and community members
            </p>
          </div>
        </section>

        {/* Filters Section */}
        <section className="py-8 border-b bg-muted/30">
          <div className="container">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="md:col-span-2">
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search by item or donor"
                    className="pl-10"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
              </div>
              
              <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All categories</SelectItem>
                  <SelectItem value="Fresh produce">Fresh produce</SelectItem>
                  <SelectItem value="Bakery">Bakery</SelectItem>
                  <SelectItem value="Cooked meals">Cooked meals</SelectItem>
                  <SelectItem value="Canned goods">Canned goods</SelectItem>
                  <SelectItem value="Other">Other</SelectItem>
                </SelectContent>
              </Select>

              <Select value={distanceFilter} onValueChange={setDistanceFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Distance" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Any distance</SelectItem>
                  <SelectItem value="5">Within 5 km</SelectItem>
                  <SelectItem value="10">Within 10 km</SelectItem>
                  <SelectItem value="25">Within 25 km</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </section>

        {/* Donations Grid */}
        <section className="py-12">
          <div className="container">
            {filteredDonations.length === 0 ? (
              <Card className="p-12 text-center">
                <AlertCircle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">No donations found</h3>
                <p className="text-muted-foreground">
                  Try changing your filters or search criteria
                </p>
              </Card>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredDonations.map((donation) => (
                  <Card key={donation.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                    <img 
                      src={donation.image} 
                      alt={donation.title}
                      className="w-full h-48 object-cover"
                    />
                    <CardHeader>
                      <div className="flex gap-2 mb-2">
                        {donation.tags.map((tag) => (
                          <Badge 
                            key={tag} 
                            variant={tag.includes("Expiring") ? "destructive" : "secondary"}
                          >
                            {tag}
                          </Badge>
                        ))}
                      </div>
                      <CardTitle>{donation.title}</CardTitle>
                      <CardDescription>
                        {donation.donor} • {donation.donorType}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2 text-sm">
                        <div className="flex items-center gap-2">
                          <Package className="h-4 w-4 text-muted-foreground" />
                          <span>{donation.quantity}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4 text-muted-foreground" />
                          <span>Expires: {donation.expiryDate}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin className="h-4 w-4 text-muted-foreground" />
                          <span>{donation.location}</span>
                        </div>
                      </div>
                    </CardContent>
                    <CardFooter>
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button className="w-full" onClick={() => setSelectedDonation(donation)}>
                            View Details
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-2xl">
                          <DialogHeader>
                            <DialogTitle>{donation.title}</DialogTitle>
                            <DialogDescription>
                              {donation.donor} • {donation.donorType}
                            </DialogDescription>
                          </DialogHeader>
                          
                          <div className="space-y-4">
                            <img 
                              src={donation.image} 
                              alt={donation.title}
                              className="w-full h-64 object-cover rounded-lg"
                            />
                            
                            <div className="flex gap-2">
                              {donation.tags.map((tag) => (
                                <Badge 
                                  key={tag} 
                                  variant={tag.includes("Expiring") ? "destructive" : "secondary"}
                                >
                                  {tag}
                                </Badge>
                              ))}
                            </div>

                            <div className="grid grid-cols-2 gap-4 p-4 bg-muted/50 rounded-lg">
                              <div>
                                <p className="text-sm text-muted-foreground">Quantity</p>
                                <p className="font-semibold">{donation.quantity}</p>
                              </div>
                              <div>
                                <p className="text-sm text-muted-foreground">Expiry</p>
                                <p className="font-semibold">{donation.expiryDate}</p>
                              </div>
                              <div>
                                <p className="text-sm text-muted-foreground">Location</p>
                                <p className="font-semibold">{donation.location}</p>
                              </div>
                              <div>
                                <p className="text-sm text-muted-foreground">Category</p>
                                <p className="font-semibold">{donation.category}</p>
                              </div>
                            </div>

                            <div>
                              <h4 className="font-semibold mb-2">Description</h4>
                              <p className="text-sm text-muted-foreground">{donation.description}</p>
                            </div>

                            <div className="space-y-4 pt-4 border-t">
                              <h4 className="font-semibold">Request this donation</h4>
                              
                              <div className="space-y-2">
                                <Label htmlFor="quantity">Quantity needed</Label>
                                <Input 
                                  id="quantity"
                                  type="number"
                                  placeholder="Enter quantity"
                                  value={requestQuantity}
                                  onChange={(e) => setRequestQuantity(e.target.value)}
                                />
                              </div>

                              <div className="space-y-2">
                                <Label htmlFor="message">Message (optional)</Label>
                                <Textarea 
                                  id="message"
                                  placeholder="How will you use this donation?"
                                  value={requestMessage}
                                  onChange={(e) => setRequestMessage(e.target.value)}
                                />
                              </div>
                            </div>
                          </div>

                          <DialogFooter>
                            <Button variant="outline" onClick={() => setSelectedDonation(null)}>
                              Cancel
                            </Button>
                            <Button onClick={handleRequest}>
                              Submit Request
                            </Button>
                          </DialogFooter>
                        </DialogContent>
                      </Dialog>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

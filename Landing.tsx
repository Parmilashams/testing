import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Link } from "react-router-dom";
import { ShoppingBag, Users, Shield, TrendingUp, Clock, MapPin } from "lucide-react";
import heroImage from "@/assets/hero-food-sharing.jpg";

export default function Landing() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 hero-gradient opacity-10" />
        <div className="container relative py-24 md:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <h1 className="text-gradient">
                Turn surplus food into community support
              </h1>
              <p className="text-xl text-muted-foreground max-w-xl">
                Restaurants, groceries, and households can post surplus food so local charities and families can claim it before it goes to waste.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" asChild className="text-lg">
                  <Link to="/signup?role=donor">Get started as Donor</Link>
                </Button>
                <Button size="lg" variant="secondary" asChild className="text-lg">
                  <Link to="/recipient">Browse Donations</Link>
                </Button>
              </div>
              <div className="flex gap-8 pt-4">
                <div>
                  <div className="text-3xl font-bold text-primary">10K+</div>
                  <div className="text-sm text-muted-foreground">kg food saved</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary">500+</div>
                  <div className="text-sm text-muted-foreground">families supported</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary">150+</div>
                  <div className="text-sm text-muted-foreground">active donors</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-video rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src={heroImage} 
                  alt="Fresh food being shared in community"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-24 bg-muted/50">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="mb-4">How it works</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Simple steps to reduce food waste and support your community
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-2 hover:border-primary transition-colors">
              <CardContent className="pt-6">
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <ShoppingBag className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl mb-3">For Donors</h3>
                <p className="text-muted-foreground">
                  Create a listing with item details, quantity, expiry date, and pickup window. Add photos to showcase your donation.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-primary transition-colors">
              <CardContent className="pt-6">
                <div className="h-12 w-12 rounded-lg bg-secondary/10 flex items-center justify-center mb-4">
                  <Users className="h-6 w-6 text-secondary" />
                </div>
                <h3 className="text-xl mb-3">For Recipients</h3>
                <p className="text-muted-foreground">
                  Browse available donations, filter by category and distance, and request items that match your needs.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-primary transition-colors">
              <CardContent className="pt-6">
                <div className="h-12 w-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                  <Shield className="h-6 w-6 text-accent" />
                </div>
                <h3 className="text-xl mb-3">For Admins</h3>
                <p className="text-muted-foreground">
                  Verify donors to keep the platform safe and compliant. Review applications and maintain quality standards.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Benefits for Donors */}
      <section id="donors" className="py-24">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2>Benefits for Donors</h2>
              <p className="text-lg text-muted-foreground">
                Turn your surplus into impact. Whether you're a restaurant, grocery store, or household, you can make a difference.
              </p>
              
              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <TrendingUp className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Reduce waste</h4>
                    <p className="text-muted-foreground">Prevent perfectly good food from going to landfill</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Users className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Help your community</h4>
                    <p className="text-muted-foreground">Support local charities and families in need</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Clock className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Quick and easy</h4>
                    <p className="text-muted-foreground">Create listings in minutes with our simple interface</p>
                  </div>
                </div>
              </div>

              <Button size="lg" asChild>
                <Link to="/signup?role=donor">Become a Donor</Link>
              </Button>
            </div>

            <Card>
              <CardContent className="p-8">
                <h3 className="mb-4">What you can donate</h3>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-primary">✓</span>
                    <span>Fresh produce and vegetables</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">✓</span>
                    <span>Bakery items and baked goods</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">✓</span>
                    <span>Prepared meals and cooked food</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">✓</span>
                    <span>Canned and packaged goods</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">✓</span>
                    <span>Dairy and refrigerated items</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Benefits for Recipients */}
      <section id="recipients" className="py-24 bg-muted/50">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <Card className="order-2 lg:order-1">
              <CardContent className="p-8">
                <h3 className="mb-4">How to find donations</h3>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <MapPin className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>Filter by distance to find donations near you</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ShoppingBag className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>Browse by category to find what you need</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Clock className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>See expiry dates and pickup windows</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Users className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>Request items with a simple message to donors</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <div className="space-y-6 order-1 lg:order-2">
              <h2>Benefits for Recipients</h2>
              <p className="text-lg text-muted-foreground">
                Access fresh, quality food donations from verified donors in your community. Perfect for charities, nonprofits, and families.
              </p>
              
              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="h-10 w-10 rounded-lg bg-secondary/10 flex items-center justify-center flex-shrink-0">
                    <ShoppingBag className="h-5 w-5 text-secondary" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Free, quality food</h4>
                    <p className="text-muted-foreground">Access nutritious meals and fresh produce</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="h-10 w-10 rounded-lg bg-secondary/10 flex items-center justify-center flex-shrink-0">
                    <MapPin className="h-5 w-5 text-secondary" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Local pickup</h4>
                    <p className="text-muted-foreground">Find donations close to your location</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="h-10 w-10 rounded-lg bg-secondary/10 flex items-center justify-center flex-shrink-0">
                    <Shield className="h-5 w-5 text-secondary" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Verified donors</h4>
                    <p className="text-muted-foreground">All donors are verified for safety and quality</p>
                  </div>
                </div>
              </div>

              <Button size="lg" variant="secondary" asChild>
                <Link to="/recipient">Browse Donations</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="container">
          <Card className="border-2 border-primary overflow-hidden">
            <div className="hero-gradient opacity-5 absolute inset-0" />
            <CardContent className="relative p-12 text-center">
              <h2 className="mb-4">Ready to make an impact?</h2>
              <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                Join our community of donors and recipients working together to reduce food waste and fight hunger.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" asChild>
                  <Link to="/signup?role=donor">Sign up as Donor</Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link to="/signup?role=recipient">Sign up as Recipient</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  );
}

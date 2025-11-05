import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, UtensilsCrossed, Search, Clock } from "lucide-react";
import heroLibrary from "@/assets/hero-library.jpg";
import heroMess from "@/assets/hero-mess.jpg";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-br from-primary to-primary/80 text-primary-foreground">
          <div className="container py-20 md:py-28">
            <div className="max-w-3xl">
              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                Your Campus Resources, Simplified
              </h1>
              <p className="text-xl md:text-2xl mb-8 text-primary-foreground/90">
                Easily find library books and explore mess facilities all in one place
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/library">
                  <Button size="lg" variant="secondary" className="gap-2">
                    <BookOpen className="h-5 w-5" />
                    Browse Library
                  </Button>
                </Link>
                <Link to="/mess">
                  <Button size="lg" variant="outline" className="gap-2 bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/20">
                    <UtensilsCrossed className="h-5 w-5" />
                    View Mess Options
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="container py-16">
          <div className="grid gap-8 md:grid-cols-2">
            {/* Library Feature */}
            <Card className="overflow-hidden hover:shadow-xl transition-shadow">
              <div className="aspect-video overflow-hidden">
                <img 
                  src={heroLibrary} 
                  alt="Library facilities" 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardHeader>
                <div className="flex items-center gap-2 mb-2">
                  <BookOpen className="h-6 w-6 text-primary" />
                  <CardTitle className="text-2xl">Library Catalog</CardTitle>
                </div>
                <CardDescription className="text-base">
                  Search thousands of books by title, author, or subject
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start gap-3">
                  <Search className="h-5 w-5 text-primary mt-0.5" />
                  <div>
                    <h4 className="font-semibold">Advanced Search</h4>
                    <p className="text-sm text-muted-foreground">Find exactly what you need with powerful filters</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="h-5 w-5 text-primary mt-0.5" />
                  <div>
                    <h4 className="font-semibold">Real-time Availability</h4>
                    <p className="text-sm text-muted-foreground">Check book availability instantly</p>
                  </div>
                </div>
                <Link to="/library">
                  <Button className="w-full mt-4">Explore Library</Button>
                </Link>
              </CardContent>
            </Card>

            {/* Mess Feature */}
            <Card className="overflow-hidden hover:shadow-xl transition-shadow">
              <div className="aspect-video overflow-hidden">
                <img 
                  src={heroMess} 
                  alt="Mess facilities" 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardHeader>
                <div className="flex items-center gap-2 mb-2">
                  <UtensilsCrossed className="h-6 w-6 text-secondary" />
                  <CardTitle className="text-2xl">Mess Facilities</CardTitle>
                </div>
                <CardDescription className="text-base">
                  Browse and compare campus dining options
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start gap-3">
                  <UtensilsCrossed className="h-5 w-5 text-secondary mt-0.5" />
                  <div>
                    <h4 className="font-semibold">Daily Menus</h4>
                    <p className="text-sm text-muted-foreground">View current menus and specialty items</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="h-5 w-5 text-secondary mt-0.5" />
                  <div>
                    <h4 className="font-semibold">Timings & Ratings</h4>
                    <p className="text-sm text-muted-foreground">Check operating hours and student reviews</p>
                  </div>
                </div>
                <Link to="/mess">
                  <Button variant="secondary" className="w-full mt-4">View Mess Options</Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-accent/50 py-16">
          <div className="container text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Save Time, Stay Informed
            </h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Access all your campus resources from one convenient platform
            </p>
          </div>
        </section>
      </main>

      <footer className="border-t py-8">
        <div className="container text-center text-sm text-muted-foreground">
          <p>© 2025 Campus Resources. Making campus life easier for students.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;

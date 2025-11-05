import Navbar from "@/components/Navbar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, Star, UtensilsCrossed } from "lucide-react";

const messData = [
  {
    id: 1,
    name: "North Campus Mess",
    timing: "7:00 AM - 9:00 PM",
    rating: 4.5,
    menu: ["Breakfast: Idli, Dosa, Poha", "Lunch: Rice, Dal, Sabji, Roti", "Dinner: Rice, Paneer, Chapati"],
    specialty: "South Indian",
  },
  {
    id: 2,
    name: "South Campus Mess",
    timing: "7:30 AM - 9:30 PM",
    rating: 4.2,
    menu: ["Breakfast: Paratha, Bread, Eggs", "Lunch: Biryani, Raita, Salad", "Dinner: Rice, Chicken, Roti"],
    specialty: "North Indian",
  },
  {
    id: 3,
    name: "Central Cafeteria",
    timing: "8:00 AM - 10:00 PM",
    rating: 4.7,
    menu: ["Breakfast: Continental", "Lunch: Multi-cuisine", "Dinner: Chinese, Indian"],
    specialty: "Multi-cuisine",
  },
];

const Mess = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="container py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Campus Mess Facilities</h1>
          <p className="text-muted-foreground">Browse mess options, menus, and timings</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {messData.map((mess) => (
            <Card key={mess.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between gap-2">
                  <UtensilsCrossed className="h-5 w-5 text-secondary mt-1" />
                  <Badge variant="secondary">{mess.specialty}</Badge>
                </div>
                <CardTitle className="text-xl">{mess.name}</CardTitle>
                <CardDescription className="flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  {mess.timing}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-2">
                  <Star className="h-5 w-5 fill-secondary text-secondary" />
                  <span className="font-semibold">{mess.rating}</span>
                  <span className="text-sm text-muted-foreground">/ 5.0</span>
                </div>
                
                <div>
                  <h4 className="font-semibold mb-2">Today's Menu:</h4>
                  <ul className="space-y-1 text-sm">
                    {mess.menu.map((item, index) => (
                      <li key={index} className="text-muted-foreground">
                        • {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Mess;

import { useState } from "react";
import Navbar from "@/components/Navbar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Search, BookOpen } from "lucide-react";

// Sample book data
const booksData = [
  {
    id: 1,
    title: "Introduction to Algorithms",
    author: "Thomas H. Cormen",
    subject: "Computer Science",
    available: true,
    copies: 3,
  },
  {
    id: 2,
    title: "Clean Code",
    author: "Robert C. Martin",
    subject: "Software Engineering",
    available: true,
    copies: 2,
  },
  {
    id: 3,
    title: "The Pragmatic Programmer",
    author: "Andrew Hunt",
    subject: "Software Engineering",
    available: false,
    copies: 0,
  },
  {
    id: 4,
    title: "Design Patterns",
    author: "Gang of Four",
    subject: "Software Architecture",
    available: true,
    copies: 1,
  },
  {
    id: 5,
    title: "Database System Concepts",
    author: "Abraham Silberschatz",
    subject: "Database",
    available: true,
    copies: 4,
  },
  {
    id: 6,
    title: "Computer Networks",
    author: "Andrew S. Tanenbaum",
    subject: "Networking",
    available: true,
    copies: 2,
  },
];

const Library = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [books] = useState(booksData);

  const filteredBooks = books.filter((book) =>
    book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    book.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
    book.subject.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="container py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Library Catalog</h1>
          <p className="text-muted-foreground">Search and check availability of books</p>
        </div>

        <div className="mb-8 flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by title, author, or subject..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <Button>Search</Button>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredBooks.map((book) => (
            <Card key={book.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between gap-2">
                  <BookOpen className="h-5 w-5 text-primary mt-1" />
                  <Badge variant={book.available ? "default" : "destructive"}>
                    {book.available ? "Available" : "Out of Stock"}
                  </Badge>
                </div>
                <CardTitle className="text-xl">{book.title}</CardTitle>
                <CardDescription>{book.author}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <p className="text-sm">
                    <span className="font-medium">Subject:</span> {book.subject}
                  </p>
                  <p className="text-sm">
                    <span className="font-medium">Copies Available:</span> {book.copies}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredBooks.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No books found matching your search.</p>
          </div>
        )}
      </main>
    </div>
  );
};

export default Library;

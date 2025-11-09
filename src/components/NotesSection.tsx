import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, Plus } from "lucide-react";

const NotesSection = () => {
  const sampleNotes = [
    {
      title: "Fundamentals of Algorithm",
      subject: "CS 301",
      description: "Big O notation, sorting algorithms, graph traversal methods, and complexity analysis.",
      color: "from-secondary to-secondary/80"
    },
    {
      title: "Group Project",
      subject: "CS 350",
      description: "Planning docs and code structure for the semester group project on web applications.",
      color: "from-accent to-accent/80"
    },
    {
      title: "Networks and Operating System",
      subject: "CS 280",
      description: "TCP/IP protocols, process scheduling, memory management, and threading concepts.",
      color: "from-primary to-primary/80"
    }
  ];

  return (
    <section className="py-20 px-4 bg-muted/30">
      <div className="container mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">
            My Notes
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Store and organize your CS course notes in one place
          </p>
          <Button size="lg" className="mt-4">
            <Plus className="w-4 h-4 mr-2" />
            Add New Note
          </Button>
        </div>

        {/* Notes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sampleNotes.map((note, index) => (
            <Card 
              key={index} 
              className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-0 overflow-hidden"
              style={{ boxShadow: "var(--shadow-card)" }}
            >
              {/* Colored header */}
              <div className={`h-2 bg-gradient-to-r ${note.color}`} />
              
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="space-y-1 flex-1">
                    <CardTitle className="text-xl group-hover:text-primary transition-colors">
                      {note.title}
                    </CardTitle>
                    <CardDescription className="font-medium text-primary/70">
                      {note.subject}
                    </CardDescription>
                  </div>
                  <FileText className="w-5 h-5 text-muted-foreground" />
                </div>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">
                  {note.description}
                </p>
                
                {/* Simple footer */}
                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <span className="text-sm text-muted-foreground">
                    {note.subject}
                  </span>
                  <Button variant="ghost" size="sm">
                    View
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

      </div>
    </section>
  );
};

export default NotesSection;

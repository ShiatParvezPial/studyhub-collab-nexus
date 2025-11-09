import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Users, Calendar, Plus } from "lucide-react";

const StudyGroupsSection = () => {
  const studyGroups = [
    {
      name: "Data Structures Study",
      subject: "CS 201",
      members: 0,
      nextSession: "Not scheduled",
      description: "Group for working through DS assignments and exam prep",
      color: "bg-primary/10 text-primary"
    },
    {
      name: "Web Dev Project Team",
      subject: "CS 250",
      members: 0,
      nextSession: "Not scheduled",
      description: "Collaborate on the final web development project",
      color: "bg-secondary/10 text-secondary"
    },
    {
      name: "Java Help Group",
      subject: "CS 101",
      members: 0,
      nextSession: "Not scheduled",
      description: "Help each other with Java assignments and concepts",
      color: "bg-accent/10 text-accent"
    }
  ];

  return (
    <section className="py-20 px-4 bg-muted/30">
      <div className="container mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="text-center space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
            <Users className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">Work Together</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">
            Study Groups
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Create groups to work on assignments and study for exams
          </p>
        </div>

        {/* Study Groups Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {studyGroups.map((group, index) => (
            <Card 
              key={index} 
              className="border-0 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              style={{ boxShadow: "var(--shadow-card)" }}
            >
              <CardHeader>
                <div className="flex items-start justify-between mb-2">
                  <div className={`p-2 rounded-lg ${group.color}`}>
                    <Users className="w-5 h-5" />
                  </div>
                  <span className="text-sm font-medium text-muted-foreground">
                    {group.subject}
                  </span>
                </div>
                <CardTitle className="text-xl">{group.name}</CardTitle>
                <CardDescription>{group.description}</CardDescription>
              </CardHeader>
              
              <CardContent className="space-y-4">
                {/* Members info */}
                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground">
                    No members yet
                  </span>
                </div>

                {/* Next session */}
                <div className="flex items-center gap-2 text-sm text-muted-foreground bg-muted/50 rounded-lg p-3">
                  <Calendar className="w-4 h-4" />
                  <span>{group.nextSession}</span>
                </div>

                {/* Actions */}
                <div className="flex gap-2 pt-2">
                  <Button className="flex-1" variant="outline">
                    Setup Group
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Create Group CTA */}
        <Card className="border-2 border-dashed border-primary/30 bg-primary/5 hover:bg-primary/10 transition-all">
          <CardContent className="flex flex-col items-center justify-center py-12 text-center">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
              <Plus className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-2xl font-bold text-foreground mb-2">
              Need Another Group?
            </h3>
            <p className="text-muted-foreground mb-6 max-w-md">
              Add more study groups for different courses
            </p>
            <Button size="lg">
              Create Study Group
            </Button>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default StudyGroupsSection;

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Brain, Clock } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { supabase } from "../lib/supabaseClient";

const QuizSection = () => {
  const navigate = useNavigate();
  const [quizzes, setQuizzes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [session, setSession] = useState<any>(null);

  useEffect(() => {
    // Fetch quizzes
    loadQuizzes();

    // Check current session
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
    });

    // Listen for session changes (login/logout)
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => {
      listener.subscription.unsubscribe();
    };
  }, []);

  const loadQuizzes = async () => {
    try {
      const { data, error } = await supabase.from("quizzes").select("*").limit(3);
      if (error) throw error;
      setQuizzes(data || []);
    } catch (error) {
      console.error("Error loading quizzes:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleTakeQuiz = (quizId: string) => {
    navigate(`/quiz/${quizId}`);
  };

  const handleCreateQuiz = () => {
    navigate("/create-quiz");
  };

  return (
    <section className="py-20 px-4 bg-background" id="quizzes">
      <div className="container mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="text-center space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/10 border border-secondary/20">
            <Brain className="w-4 h-4 text-secondary" />
            <span className="text-sm font-medium text-secondary">Practice Makes Perfect</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">Quiz Yourself</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Create quizzes to prepare for your CS exams
          </p>
        </div>

        {/* Quiz List */}
        <div className="space-y-6">
          <h3 className="text-2xl font-bold text-foreground text-center">
            {loading ? "Loading..." : quizzes.length > 0 ? "Available Quizzes" : "No Quizzes Yet"}
          </h3>

          {!loading && quizzes.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {quizzes.map((quiz) => (
                <Card
                  key={quiz.id}
                  className="border-0 hover:shadow-xl transition-all duration-300"
                  style={{ boxShadow: "var(--shadow-card)" }}
                >
                  <CardHeader>
                    <CardTitle className="text-xl">{quiz.title}</CardTitle>
                    <CardDescription className="flex items-center gap-4 text-sm">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {quiz.duration} min
                      </span>
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary">
                        {quiz.difficulty}
                      </span>
                      <span className="text-sm text-muted-foreground">{quiz.subject}</span>
                    </div>
                    <Button className="w-full" onClick={() => handleTakeQuiz(quiz.id)}>
                      Take Quiz
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {!loading && quizzes.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground mb-4">
                No quizzes available yet. Create one to get started!
              </p>
            </div>
          )}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          {session ? (
            <Button
              size="lg"
              className="bg-blue-600 hover:bg-blue-700 text-white border-2"
              onClick={handleCreateQuiz}
            >
              Create New Quiz
            </Button>
          ) : (
            <Button
              size="lg"
              variant="outline"
              className="border-2"
              onClick={() => navigate("/auth")}
            >
              Sign in to Create Quiz
            </Button>
          )}
        </div>
      </div>
    </section>
  );
};

export default QuizSection;

import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import NotesSection from "@/components/NotesSection";
import QuizSection from "@/components/QuizSection";
import StudyGroupsSection from "@/components/StudyGroupsSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <Hero />
        <NotesSection />
        <QuizSection />
        <StudyGroupsSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;

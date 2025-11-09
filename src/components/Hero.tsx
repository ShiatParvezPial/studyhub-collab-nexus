import { Button } from "@/components/ui/button";
import { BookOpen, Users, Brain } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-primary via-primary to-primary/90">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-1/2 -left-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute -bottom-1/2 -right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>
      
      <div className="container relative z-10 px-4 py-20">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20">
            <Brain className="w-4 h-4 text-white" />
            <span className="text-sm font-medium text-white">Collaborative Learning Platform</span>
          </div>
          
          {/* Main heading */}
          <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight">
            Study Smarter,
            <br />
            <span className="bg-gradient-to-r from-secondary to-accent bg-clip-text text-transparent">
              Together
            </span>
          </h1>
          
          {/* Description */}
          <p className="text-xl md:text-2xl text-white/90 max-w-2xl mx-auto">
            A student project for sharing CS notes, creating practice quizzes, 
            and studying together. Built to make learning easier.
          </p>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            <Button 
              size="lg" 
              className="bg-white text-primary hover:bg-white/90 font-semibold px-8 py-6 text-lg shadow-lg hover:shadow-xl transition-all"
            >
              Get Started Free
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="bg-transparent border-2 border-white text-white hover:bg-white/10 font-semibold px-8 py-6 text-lg"
            >
              See How It Works
            </Button>
          </div>
          
          {/* Feature highlights */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-12">
            <div className="flex flex-col items-center gap-3 p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-all">
              <div className="p-3 rounded-full bg-secondary/20">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-semibold text-white text-lg">Course Notes</h3>
              <p className="text-white/80 text-sm">Share notes from CS lectures and labs</p>
            </div>
            
            <div className="flex flex-col items-center gap-3 p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-all">
              <div className="p-3 rounded-full bg-accent/20">
                <Brain className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-semibold text-white text-lg">Practice Quizzes</h3>
              <p className="text-white/80 text-sm">Test yourself before exams</p>
            </div>
            
            <div className="flex flex-col items-center gap-3 p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-all">
              <div className="p-3 rounded-full bg-primary/20">
                <Users className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-semibold text-white text-lg">Study Together</h3>
              <p className="text-white/80 text-sm">Form groups for assignments and exams</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

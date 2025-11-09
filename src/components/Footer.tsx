import { Brain, Github, Linkedin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-foreground text-background py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center gap-6">
          {/* Brand */}
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-background/10 flex items-center justify-center">
              <Brain className="w-6 h-6 text-background" />
            </div>
            <span className="text-xl font-bold">StudyHub</span>
          </div>
          
          <p className="text-background/70 text-sm text-center max-w-md">
            A student project for collaborative learning in Computer Science
          </p>

          {/* Social links */}
          <div className="flex items-center gap-4">
            <a href="#" className="text-background/70 hover:text-background transition-colors">
              <Github className="w-5 h-5" />
            </a>
            <a href="#" className="text-background/70 hover:text-background transition-colors">
              <Linkedin className="w-5 h-5" />
            </a>
          </div>

          {/* Copyright */}
          <p className="text-sm text-background/70 pt-4 border-t border-background/10 w-full text-center">
            © 2024 StudyHub. Built as a learning project.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

import { Code2, User, Settings, BookOpen, Trophy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import ProfileSidebar from "./ProfileSidebar";

const Header = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <>
      <ProfileSidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
    <header className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
      <div className="container flex h-16 items-center">
        <div className="mr-8 flex items-center space-x-2">
          <Code2 className="h-6 w-6 text-primary" />
          <span className="text-xl font-bold bg-gradient-primary bg-clip-text text-transparent">
            CodeMaster
          </span>
        </div>
        
        <nav className="flex items-center space-x-6 text-sm font-medium">
          <a
            href="#dashboard"
            className="transition-colors hover:text-primary text-foreground/80"
          >
            Dashboard
          </a>
          <a
            href="#courses"
            className="transition-colors hover:text-primary text-foreground/80"
          >
            Courses
          </a>
          <a
            href="#practice"
            className="transition-colors hover:text-primary text-foreground/80"
          >
            Practice
          </a>
          <a
            href="#tutorials"
            className="transition-colors hover:text-primary text-foreground/80"
          >
            Tutorials
          </a>
        </nav>

        <div className="ml-auto flex items-center space-x-4">
          <Button variant="ghost" size="sm">
            <Trophy className="h-4 w-4 mr-2" />
            Achievements
          </Button>
          <Button variant="ghost" size="sm">
            <Settings className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="sm" onClick={() => setIsSidebarOpen(true)}>
            <User className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </header>
    </>
  );
};

export default Header;
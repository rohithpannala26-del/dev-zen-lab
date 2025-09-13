import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import Dashboard from "@/components/Dashboard";
import CodeEditor from "@/components/CodeEditor";
import CoursesSection from "@/components/CoursesSection";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      
      <div className="container py-12">
        <Tabs defaultValue="dashboard" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-8">
            <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
            <TabsTrigger value="courses">My Courses</TabsTrigger>
            <TabsTrigger value="editor">Code Editor</TabsTrigger>
          </TabsList>
          
          <TabsContent value="dashboard">
            <Dashboard />
          </TabsContent>
          
          <TabsContent value="courses">
            <CoursesSection />
          </TabsContent>
          
          <TabsContent value="editor">
            <div className="py-8">
              <h2 className="text-2xl font-bold mb-6">Interactive Code Editor</h2>
              <CodeEditor />
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Index;
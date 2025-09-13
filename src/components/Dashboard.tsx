import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, Code, Trophy, Clock, BookOpen, Target } from "lucide-react";
import ExerciseCard from "./ExerciseCard";

const Dashboard = () => {
  const exercises = [
    {
      title: "Array Manipulation",
      description: "Learn to work with arrays and common operations",
      difficulty: "Beginner" as const,
      language: "JavaScript",
      duration: "15 min",
      completed: true
    },
    {
      title: "Recursive Functions",
      description: "Master recursion with practical examples",
      difficulty: "Intermediate" as const,
      language: "Python",
      duration: "25 min",
      hasError: true
    },
    {
      title: "Binary Tree Traversal",
      description: "Implement different tree traversal algorithms",
      difficulty: "Advanced" as const,
      language: "JavaScript",
      duration: "35 min"
    }
  ];

  return (
    <div className="container py-8 space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Welcome back, Alex!</h1>
          <p className="text-muted-foreground">Continue your coding journey</p>
        </div>
        <Badge className="bg-gradient-primary text-white border-0">
          <Trophy className="h-4 w-4 mr-2" />
          Level 12
        </Badge>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Exercises</CardTitle>
            <Code className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">127</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-success">+12</span> this week
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Streak</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">23 days</div>
            <p className="text-xs text-muted-foreground">
              Keep it up!
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Study Time</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">45h</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-success">+5.2h</span> this week
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Accuracy</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">87%</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-success">+2%</span> improvement
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Progress Section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <BookOpen className="h-5 w-5" />
            Current Progress
          </CardTitle>
          <CardDescription>Track your learning journey across different topics</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>JavaScript Fundamentals</span>
              <span>85%</span>
            </div>
            <Progress value={85} className="h-2" />
          </div>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Data Structures</span>
              <span>62%</span>
            </div>
            <Progress value={62} className="h-2" />
          </div>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Algorithms</span>
              <span>43%</span>
            </div>
            <Progress value={43} className="h-2" />
          </div>
        </CardContent>
      </Card>

      {/* Recent Exercises */}
      <div>
        <h2 className="text-2xl font-bold mb-6">Continue Learning</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {exercises.map((exercise, index) => (
            <ExerciseCard key={index} {...exercise} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
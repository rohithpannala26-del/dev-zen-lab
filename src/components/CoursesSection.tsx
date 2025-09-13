import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { BookOpen, Clock, Users, Star, Play, CheckCircle } from "lucide-react";

const CoursesSection = () => {
  const courses = [
    {
      id: 1,
      title: "JavaScript Fundamentals",
      description: "Master the basics of JavaScript programming from variables to functions",
      instructor: "Sarah Johnson",
      duration: "6 weeks",
      students: 1247,
      rating: 4.8,
      progress: 85,
      level: "Beginner",
      enrolled: true,
      completed: false,
      lessons: 24,
      image: "🟨"
    },
    {
      id: 2,
      title: "React Development",
      description: "Build modern web applications with React and its ecosystem",
      instructor: "Michael Chen",
      duration: "8 weeks",
      students: 892,
      rating: 4.9,
      progress: 0,
      level: "Intermediate",
      enrolled: false,
      completed: false,
      lessons: 32,
      image: "⚛️"
    },
    {
      id: 3,
      title: "Data Structures & Algorithms",
      description: "Essential computer science concepts for technical interviews",
      instructor: "David Smith",
      duration: "10 weeks",
      students: 2156,
      rating: 4.7,
      progress: 62,
      level: "Intermediate",
      enrolled: true,
      completed: false,
      lessons: 40,
      image: "🔢"
    },
    {
      id: 4,
      title: "Python for Beginners",
      description: "Learn Python programming from scratch with hands-on projects",
      instructor: "Emily Rodriguez",
      duration: "5 weeks",
      students: 1543,
      rating: 4.9,
      progress: 100,
      level: "Beginner",
      enrolled: true,
      completed: true,
      lessons: 20,
      image: "🐍"
    },
    {
      id: 5,
      title: "Full-Stack Web Development",
      description: "Complete web development course covering frontend and backend",
      instructor: "Alex Thompson",
      duration: "12 weeks",
      students: 687,
      rating: 4.8,
      progress: 0,
      level: "Advanced",
      enrolled: false,
      completed: false,
      lessons: 50,
      image: "🌐"
    },
    {
      id: 6,
      title: "Machine Learning Basics",
      description: "Introduction to ML concepts and practical implementation",
      instructor: "Dr. Lisa Wang",
      duration: "9 weeks",
      students: 934,
      rating: 4.6,
      progress: 0,
      level: "Advanced",
      enrolled: false,
      completed: false,
      lessons: 36,
      image: "🤖"
    }
  ];

  const getLevelColor = (level: string) => {
    switch (level) {
      case "Beginner": return "bg-success/10 text-success";
      case "Intermediate": return "bg-warning/10 text-warning";
      case "Advanced": return "bg-destructive/10 text-destructive";
      default: return "bg-muted";
    }
  };

  return (
    <div className="container py-8 space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">My Courses</h1>
          <p className="text-muted-foreground">Continue your learning journey</p>
        </div>
        <Button className="bg-gradient-primary text-white border-0">
          <BookOpen className="h-4 w-4 mr-2" />
          Browse All Courses
        </Button>
      </div>

      {/* Filter Tabs */}
      <div className="flex space-x-1 bg-muted p-1 rounded-lg w-fit">
        <Button variant="ghost" size="sm" className="bg-background text-foreground">
          All Courses
        </Button>
        <Button variant="ghost" size="sm">
          In Progress
        </Button>
        <Button variant="ghost" size="sm">
          Completed
        </Button>
        <Button variant="ghost" size="sm">
          Not Started
        </Button>
      </div>

      {/* Courses Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map((course) => (
          <Card key={course.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="text-4xl mb-2">{course.image}</div>
                <Badge className={getLevelColor(course.level)}>
                  {course.level}
                </Badge>
              </div>
              <CardTitle className="line-clamp-2">{course.title}</CardTitle>
              <CardDescription className="line-clamp-3">
                {course.description}
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-4">
              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <div className="flex items-center space-x-1">
                  <Users className="h-4 w-4" />
                  <span>{course.students.toLocaleString()}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Star className="h-4 w-4 fill-current text-yellow-400" />
                  <span>{course.rating}</span>
                </div>
              </div>

              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <div className="flex items-center space-x-1">
                  <Clock className="h-4 w-4" />
                  <span>{course.duration}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <BookOpen className="h-4 w-4" />
                  <span>{course.lessons} lessons</span>
                </div>
              </div>

              <div className="text-sm">
                <span className="text-muted-foreground">by </span>
                <span className="font-medium">{course.instructor}</span>
              </div>

              {course.enrolled && (
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Progress</span>
                    <span>{course.progress}%</span>
                  </div>
                  <Progress value={course.progress} className="h-2" />
                </div>
              )}
            </CardContent>

            <CardFooter>
              {course.completed ? (
                <Button className="w-full" variant="outline">
                  <CheckCircle className="h-4 w-4 mr-2 text-success" />
                  Completed
                </Button>
              ) : course.enrolled ? (
                <Button className="w-full bg-gradient-primary text-white border-0">
                  <Play className="h-4 w-4 mr-2" />
                  Continue Learning
                </Button>
              ) : (
                <Button className="w-full" variant="outline">
                  <BookOpen className="h-4 w-4 mr-2" />
                  Enroll Now
                </Button>
              )}
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default CoursesSection;
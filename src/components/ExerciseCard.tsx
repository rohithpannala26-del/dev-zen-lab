import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Clock, Code, CheckCircle2, AlertCircle } from "lucide-react";

interface ExerciseCardProps {
  title: string;
  description: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  language: string;
  duration: string;
  completed?: boolean;
  hasError?: boolean;
}

const ExerciseCard = ({ 
  title, 
  description, 
  difficulty, 
  language, 
  duration, 
  completed = false,
  hasError = false 
}: ExerciseCardProps) => {
  const getDifficultyColor = (level: string) => {
    switch (level) {
      case "Beginner":
        return "bg-success/20 text-success border-success/30";
      case "Intermediate":
        return "bg-warning/20 text-warning border-warning/30";
      case "Advanced":
        return "bg-destructive/20 text-destructive border-destructive/30";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  return (
    <Card className="group hover:shadow-glow transition-all duration-300 border-border/50 hover:border-primary/30">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="space-y-2">
            <CardTitle className="text-lg group-hover:text-primary transition-colors">
              {title}
            </CardTitle>
            <CardDescription className="text-muted-foreground">
              {description}
            </CardDescription>
          </div>
          <div className="flex items-center space-x-2">
            {completed && <CheckCircle2 className="h-5 w-5 text-success" />}
            {hasError && <AlertCircle className="h-5 w-5 text-destructive" />}
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <div className="flex items-center space-x-3">
          <Badge variant="outline" className={getDifficultyColor(difficulty)}>
            {difficulty}
          </Badge>
          <Badge variant="secondary">
            <Code className="h-3 w-3 mr-1" />
            {language}
          </Badge>
          <div className="flex items-center text-sm text-muted-foreground">
            <Clock className="h-3 w-3 mr-1" />
            {duration}
          </div>
        </div>
        
        <Button 
          className="w-full" 
          variant={completed ? "secondary" : "default"}
        >
          {completed ? "Review Solution" : "Start Exercise"}
        </Button>
      </CardContent>
    </Card>
  );
};

export default ExerciseCard;
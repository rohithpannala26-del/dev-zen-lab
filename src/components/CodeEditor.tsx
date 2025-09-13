import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Play, Bug, CheckCircle2, AlertTriangle, Lightbulb } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const CodeEditor = () => {
  const [code, setCode] = useState(`function fibonacci(n) {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

console.log(fibonacci(10));`);

  const [analysis, setAnalysis] = useState({
    errors: [
      { line: 4, message: "Consider memoization for better performance", type: "warning" }
    ],
    suggestions: [
      "Use dynamic programming to optimize recursive calls",
      "Add input validation for negative numbers"
    ]
  });

  const runCode = () => {
    // Simulate code execution
    console.log("Running code...");
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center space-x-2">
                <Bug className="h-5 w-5" />
                Code Editor
              </CardTitle>
              <Button onClick={runCode} size="sm">
                <Play className="h-4 w-4 mr-2" />
                Run Code
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="relative">
              <textarea
                value={code}
                onChange={(e) => setCode(e.target.value)}
                className="w-full h-64 p-4 bg-secondary rounded-lg font-mono text-sm resize-none focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="Write your code here..."
              />
              <div className="absolute top-2 right-2">
                <Badge variant="outline">JavaScript</Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Analysis Results</CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="errors" className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="errors">Errors</TabsTrigger>
                <TabsTrigger value="suggestions">Tips</TabsTrigger>
              </TabsList>
              
              <TabsContent value="errors" className="space-y-3 mt-4">
                {analysis.errors.length === 0 ? (
                  <div className="flex items-center space-x-2 text-success">
                    <CheckCircle2 className="h-4 w-4" />
                    <span className="text-sm">No errors detected!</span>
                  </div>
                ) : (
                  analysis.errors.map((error, index) => (
                    <div key={index} className="flex items-start space-x-2 p-3 bg-warning/10 rounded-lg border border-warning/20">
                      <AlertTriangle className="h-4 w-4 text-warning mt-0.5" />
                      <div>
                        <div className="text-sm font-medium">Line {error.line}</div>
                        <div className="text-sm text-muted-foreground">{error.message}</div>
                      </div>
                    </div>
                  ))
                )}
              </TabsContent>
              
              <TabsContent value="suggestions" className="space-y-3 mt-4">
                {analysis.suggestions.map((suggestion, index) => (
                  <div key={index} className="flex items-start space-x-2 p-3 bg-info/10 rounded-lg border border-info/20">
                    <Lightbulb className="h-4 w-4 text-info mt-0.5" />
                    <div className="text-sm text-muted-foreground">{suggestion}</div>
                  </div>
                ))}
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Output</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-secondary p-4 rounded-lg font-mono text-sm">
              <div className="text-success">55</div>
              <div className="text-muted-foreground mt-2">Execution completed in 0.02s</div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default CodeEditor;
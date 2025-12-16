import { useState } from "react";

import { Header } from "../components/Header";
import { SideMenu } from "../components/SideMenu";
import { ShareDialog } from "../components/ShareDialog";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Clock, Award, Share2 } from "lucide-react";

const historyData = [
  {
    quizId: "quiz-1",
    score: 85,
    totalQuestions: 10,
    correctCount: 8,
    questions: [],
    submittedAt: "2024-12-09T10:30:00",
  },
  {
    quizId: "quiz-2",
    score: 70,
    totalQuestions: 5,
    correctCount: 3,
    questions: [],
    submittedAt: "2024-12-08T15:20:00",
  },
  {
    quizId: "quiz-3",
    score: 90,
    totalQuestions: 15,
    correctCount: 13,
    questions: [],
    submittedAt: "2024-12-07T09:15:00",
  },
];

export function HistoryPage() {
  const [sideMenuOpen, setSideMenuOpen] = useState(false);
  const [shareDialogOpen, setShareDialogOpen] = useState(false);
  const [selectedQuiz, setSelectedQuiz] = useState<{ quizId: string; score: number } | null>(null);

  return (
    <div className="min-h-screen bg-background">
      <Header onMenuClick={() => setSideMenuOpen(true)} />
      <div className="container max-w-4xl mx-auto p-4 space-y-6">
        <div>
          <h1>학습 기록</h1>
          <p className="text-muted-foreground mt-1">
            지금까지의 학습 결과를 확인하세요
          </p>
        </div>

        <div className="space-y-4">
          {historyData.map((result, idx) => (
            <Card key={idx}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-base">
                      퀴즈 결과
                    </CardTitle>
                  </div>
                  <Badge className="bg-blue-500 text-white border-transparent">
                    {result.score}점
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-6">
                    <div className="flex items-center gap-2">
                      <Award className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm">
                        {result.correctCount} / {result.totalQuestions} 정답
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm">
                        {new Date(result.submittedAt).toLocaleDateString("ko-KR")}
                      </span>
                    </div>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setSelectedQuiz({ quizId: result.quizId, score: result.score });
                      setShareDialogOpen(true);
                    }}
                  >
                    <Share2 className="h-4 w-4 mr-2" />
                    공유하기
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
      
      <SideMenu
        open={sideMenuOpen}
        onClose={() => setSideMenuOpen(false)}
        onLogout={() => {}}
        userName="디자인 데모"
        subscription={{
          tier: "FREE",
          remainingQuizzes: 5,
        }}
        onNavigate={() => {}}
      />
      
      {selectedQuiz && (
        <ShareDialog
          open={shareDialogOpen}
          onOpenChange={setShareDialogOpen}
          quizId={selectedQuiz.quizId}
          score={selectedQuiz.score}
        />
      )}
    </div>
  );
}

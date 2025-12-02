import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, MapPin, Fingerprint } from "lucide-react";
import { mockGetExams } from "@/services/api";
import { Exam } from "@/types";

export default function ExamList() {
  const navigate = useNavigate();
  const [exams, setExams] = useState<Exam[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchExams = async () => {
      try {
        const examData = await mockGetExams();
        setExams(examData);
      } catch (error) {
        console.error("Error fetching exams:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchExams();
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "upcoming":
        return "bg-blue-100 text-blue-800";
      case "in-progress":
        return "bg-green-100 text-green-800";
      case "completed":
        return "bg-gray-100 text-gray-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const upcomingExams = exams.filter((exam) => exam.status === "upcoming");
  const completedExams = exams.filter((exam) => exam.status === "completed");

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">My Exams</h2>
        <p className="text-muted-foreground">
          View your examination schedule and verify for upcoming exams
        </p>
      </div>

      <div className="space-y-6">
        {/* Upcoming Exams */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Upcoming Exams</h3>
          {isLoading ? (
            <div className="flex h-32 items-center justify-center">
              <p className="text-muted-foreground">Loading exams...</p>
            </div>
          ) : upcomingExams.length > 0 ? (
            <div className="grid gap-4">
              {upcomingExams.map((exam) => (
                <Card
                  key={exam.id}
                  className="hover:shadow-md transition-shadow"
                >
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg">{exam.title}</CardTitle>
                      <Badge className={getStatusColor(exam.status)}>
                        Upcoming
                      </Badge>
                    </div>
                    <CardDescription>{exam.courseCode}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-2 md:grid-cols-3 mb-4">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm">{exam.date}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm">
                          {exam.startTime} - {exam.endTime}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm">{exam.location}</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-sm text-amber-600">
                        <Fingerprint className="h-4 w-4" />
                        <span>Biometric verification required</span>
                      </div>
                      <Button
                        onClick={() => navigate(`/verify?examId=${exam.id}`)}
                      >
                        Verify Now
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="flex h-32 items-center justify-center">
                <p className="text-muted-foreground">No upcoming exams</p>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Completed Exams */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Completed Exams</h3>
          {completedExams.length > 0 ? (
            <div className="grid gap-4">
              {completedExams.map((exam) => (
                <Card key={exam.id} className="opacity-75">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg">{exam.title}</CardTitle>
                      <Badge className={getStatusColor(exam.status)}>
                        Completed
                      </Badge>
                    </div>
                    <CardDescription>{exam.courseCode}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-2 md:grid-cols-3">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm">{exam.date}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm">
                          {exam.startTime} - {exam.endTime}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm">{exam.location}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="flex h-32 items-center justify-center">
                <p className="text-muted-foreground">No completed exams</p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}

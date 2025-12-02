import { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  BarChart,
  BookOpen,
  Calendar,
  CheckCircle,
  Clock,
  Users,
} from "lucide-react";
import { mockGetExams, mockGetVerificationLogs } from "@/services/api";
import { Exam, VerificationLog } from "@/types";

export default function AdminDashboard() {
  const [exams, setExams] = useState<Exam[]>([]);
  const [logs, setLogs] = useState<VerificationLog[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [examData, logData] = await Promise.all([
          mockGetExams(),
          mockGetVerificationLogs(),
        ]);

        setExams(examData);
        setLogs(logData);
      } catch (error) {
        console.error("Error fetching dashboard data:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  // Stats calculations
  const upcomingExams = exams.filter(
    (exam) => exam.status === "upcoming",
  ).length;
  const completedExams = exams.filter(
    (exam) => exam.status === "completed",
  ).length;
  const successfulVerifications = logs.filter(
    (log) => log.status === "success",
  ).length;
  const failedVerifications = logs.filter(
    (log) => log.status === "failed",
  ).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row">
        <h2 className="text-3xl font-bold tracking-tight">Admin Dashboard</h2>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Exams</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{exams.length}</div>
            <p className="text-xs text-muted-foreground">
              {upcomingExams} upcoming, {completedExams} completed
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Verifications</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{logs.length}</div>
            <p className="text-xs text-muted-foreground">
              {successfulVerifications} successful, {failedVerifications} failed
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Success Rate</CardTitle>
            <BarChart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {logs.length > 0
                ? `${Math.round((successfulVerifications / logs.length) * 100)}%`
                : "N/A"}
            </div>
            <p className="text-xs text-muted-foreground">
              {logs.length > 0
                ? `${successfulVerifications} out of ${logs.length} attempts`
                : "No verification attempts yet"}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Active Students
            </CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">120</div>
            <p className="text-xs text-muted-foreground">
              92 with biometrics enrolled
            </p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="upcoming" className="space-y-4">
        <TabsList>
          <TabsTrigger value="upcoming" className="flex gap-2">
            <Clock className="h-4 w-4" />
            <span>Upcoming Exams</span>
          </TabsTrigger>
          <TabsTrigger value="verification" className="flex gap-2">
            <CheckCircle className="h-4 w-4" />
            <span>Recent Verifications</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="upcoming" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Upcoming Examinations</CardTitle>
              <CardDescription>
                Overview of examinations scheduled in the next 7 days.
              </CardDescription>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <div className="flex h-40 items-center justify-center">
                  <p className="text-muted-foreground">Loading exam data...</p>
                </div>
              ) : exams.filter((exam) => exam.status === "upcoming").length >
                0 ? (
                <div className="space-y-4">
                  {exams
                    .filter((exam) => exam.status === "upcoming")
                    .slice(0, 5)
                    .map((exam) => (
                      <div
                        key={exam.id}
                        className="flex items-center space-x-4 rounded-md border p-4"
                      >
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                          <BookOpen className="h-6 w-6 text-primary" />
                        </div>
                        <div className="flex-1 space-y-1">
                          <p className="text-sm font-medium leading-none">
                            {exam.title}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {exam.courseCode} • {exam.date}, {exam.startTime} -{" "}
                            {exam.endTime}
                          </p>
                        </div>
                        <div className="text-sm font-medium">
                          {exam.location}
                        </div>
                      </div>
                    ))}
                </div>
              ) : (
                <div className="flex h-40 items-center justify-center">
                  <p className="text-muted-foreground">
                    No upcoming exams scheduled.
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="verification" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Recent Verifications</CardTitle>
              <CardDescription>
                List of the most recent biometric verification attempts.
              </CardDescription>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <div className="flex h-40 items-center justify-center">
                  <p className="text-muted-foreground">
                    Loading verification data...
                  </p>
                </div>
              ) : logs.length > 0 ? (
                <div className="space-y-4">
                  {logs.map((log) => (
                    <div
                      key={log.id}
                      className="flex items-center space-x-4 rounded-md border p-4"
                    >
                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-full ${
                          log.status === "success"
                            ? "bg-green-100"
                            : "bg-red-100"
                        }`}
                      >
                        <CheckCircle
                          className={`h-5 w-5 ${
                            log.status === "success"
                              ? "text-green-600"
                              : "text-red-600"
                          }`}
                        />
                      </div>
                      <div className="flex-1 space-y-1">
                        <p className="text-sm font-medium leading-none">
                          Student ID: {log.studentId}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          Exam:{" "}
                          {exams.find((e) => e.id === log.examId)?.title ||
                            "Unknown Exam"}
                        </p>
                      </div>
                      <div className="text-right">
                        <p
                          className={`text-sm font-medium ${
                            log.status === "success"
                              ? "text-green-600"
                              : "text-red-600"
                          }`}
                        >
                          {log.status === "success" ? "Verified" : "Failed"}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {new Date(log.timestamp).toLocaleString()}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex h-40 items-center justify-center">
                  <p className="text-muted-foreground">
                    No verification logs available.
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

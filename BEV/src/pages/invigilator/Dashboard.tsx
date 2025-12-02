import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { mockGetExams, mockGetVerificationLogs } from "@/services/api";
import { Exam, VerificationLog } from "@/types";
import { Calendar, CheckCircle, Clock, Fingerprint, Users } from "lucide-react";

export default function InvigilatorDashboard() {
  const navigate = useNavigate();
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

  // Get today's exams (simplified for demo)
  const todayExams = exams
    .filter((exam) => exam.status === "upcoming")
    .slice(0, 2);

  // Recent verifications
  const recentVerifications = logs.slice(0, 5);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold tracking-tight">
          Invigilator Dashboard
        </h2>
        <Button
          onClick={() => navigate("/invigilator/verify")}
          className="flex items-center gap-2"
        >
          <Fingerprint className="h-4 w-4" />
          <span>Verify Student</span>
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Today's Exams</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{todayExams.length}</div>
            <p className="text-xs text-muted-foreground">Scheduled for today</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Students Verified
            </CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {logs.filter((log) => log.status === "success").length}
            </div>
            <p className="text-xs text-muted-foreground">
              Out of {logs.length} verification attempts
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Current Time</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {new Date().toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </div>
            <p className="text-xs text-muted-foreground">
              {new Date().toLocaleDateString([], {
                weekday: "long",
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Pending Verifications
            </CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">15</div>
            <p className="text-xs text-muted-foreground">
              Students waiting to be verified
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card className="md:col-span-1">
          <CardHeader>
            <CardTitle>Today's Examinations</CardTitle>
            <CardDescription>
              Exams scheduled for today that require verification.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="flex h-40 items-center justify-center">
                <p className="text-muted-foreground">Loading exam data...</p>
              </div>
            ) : todayExams.length > 0 ? (
              <div className="space-y-4">
                {todayExams.map((exam) => (
                  <div key={exam.id} className="rounded-md border p-4">
                    <h3 className="font-semibold">{exam.title}</h3>
                    <p className="text-sm text-muted-foreground">
                      {exam.courseCode}
                    </p>
                    <div className="mt-2 flex items-center justify-between">
                      <p className="text-sm">
                        <span className="font-medium">Time:</span>{" "}
                        {exam.startTime} - {exam.endTime}
                      </p>
                      <p className="text-sm">
                        <span className="font-medium">Location:</span>{" "}
                        {exam.location}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex h-40 items-center justify-center">
                <p className="text-muted-foreground">
                  No exams scheduled for today.
                </p>
              </div>
            )}
          </CardContent>
          <CardFooter>
            <Button
              variant="outline"
              className="w-full"
              onClick={() => navigate("/invigilator/schedule")}
            >
              View Full Schedule
            </Button>
          </CardFooter>
        </Card>

        <Card className="md:col-span-1">
          <CardHeader>
            <CardTitle>Recent Verifications</CardTitle>
            <CardDescription>
              Latest student verification attempts.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="flex h-40 items-center justify-center">
                <p className="text-muted-foreground">
                  Loading verification data...
                </p>
              </div>
            ) : recentVerifications.length > 0 ? (
              <div className="space-y-4">
                {recentVerifications.map((log) => (
                  <div
                    key={log.id}
                    className="flex justify-between rounded-md border p-4"
                  >
                    <div>
                      <h3 className="font-semibold">
                        Student ID: {log.studentId}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        Exam:{" "}
                        {exams.find((e) => e.id === log.examId)?.title ||
                          "Unknown"}
                      </p>
                    </div>
                    <div className="text-right">
                      <span
                        className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                          log.status === "success"
                            ? "bg-green-100 text-green-800"
                            : "bg-red-100 text-red-800"
                        }`}
                      >
                        {log.status === "success" ? "Verified" : "Failed"}
                      </span>
                      <p className="mt-1 text-xs text-muted-foreground">
                        {new Date(log.timestamp).toLocaleTimeString()}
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
          <CardFooter>
            <Button
              variant="outline"
              className="w-full"
              onClick={() => navigate("/invigilator/logs")}
            >
              View All Logs
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}

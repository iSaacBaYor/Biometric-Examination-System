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
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { mockGetExams } from "@/services/api";
import { Exam } from "@/types";
import {
  Fingerprint,
  Calendar,
  Clock,
  GraduationCap,
  BookOpen,
  Wifi,
  WifiOff,
  CheckCircle,
} from "lucide-react";
import { getUser } from "@/lib/auth";
import { useOffline } from "@/hooks/useOffline";
import {
  MobileDashboardWidget,
  MobileQuickAction,
} from "@/components/layout/MobileNav";

export default function StudentDashboard() {
  const navigate = useNavigate();
  const [exams, setExams] = useState<Exam[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const user = getUser();
  const { isOnline, hasQueuedRequests } = useOffline();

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

  // Get upcoming exams
  const upcomingExams = exams.filter((exam) => exam.status === "upcoming");

  // Format the user's initials for the avatar
  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((part) => part[0])
      .join("")
      .toUpperCase();
  };

  return (
    <div className="space-y-6">
      {/* Mobile-first header with offline status */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight">
            Student Dashboard
          </h2>
          <div className="flex items-center gap-2 mt-1">
            {isOnline ? (
              <Badge variant="secondary" className="text-xs">
                <Wifi className="h-3 w-3 mr-1" />
                Online
              </Badge>
            ) : (
              <Badge variant="destructive" className="text-xs">
                <WifiOff className="h-3 w-3 mr-1" />
                Offline
              </Badge>
            )}
            {hasQueuedRequests && (
              <Badge variant="outline" className="text-xs">
                Data syncing...
              </Badge>
            )}
          </div>
        </div>
        <Button
          onClick={() => navigate("/student/biometrics")}
          className="flex items-center gap-2"
        >
          <Fingerprint className="h-4 w-4" />
          <span className="hidden sm:inline">Update Biometrics</span>
          <span className="sm:hidden">Biometrics</span>
        </Button>
      </div>

      {/* Mobile-optimized widgets for small screens */}
      <div className="grid grid-cols-2 gap-4 md:hidden">
        <MobileDashboardWidget
          title="Upcoming"
          value={upcomingExams.length}
          subtitle="Exams"
          icon={Calendar}
          color="primary"
        />
        <MobileDashboardWidget
          title="Status"
          value="Verified"
          subtitle="Biometric"
          icon={CheckCircle}
          color="success"
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Welcome back, {user?.name.split(" ")[0]}</CardTitle>
            <CardDescription>
              Here's an overview of your upcoming exams and registration status.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4 md:grid-cols-2">
            <div className="flex items-center gap-4">
              <Avatar className="h-16 w-16">
                {user?.profileImage ? (
                  <AvatarImage src={user.profileImage} alt={user.name} />
                ) : null}
                <AvatarFallback className="text-lg">
                  {user ? getInitials(user.name) : "S"}
                </AvatarFallback>
              </Avatar>
              <div>
                <h3 className="font-semibold">{user?.name}</h3>
                <p className="text-sm text-muted-foreground">{user?.email}</p>
                <p className="mt-1 text-sm">Student ID: ST-{user?.id}</p>
              </div>
            </div>
            <div className="flex flex-col justify-center gap-2">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
                  <GraduationCap className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-medium">Program</p>
                  <p className="text-sm text-muted-foreground">
                    Computer Science
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
                  <BookOpen className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-medium">Semester</p>
                  <p className="text-sm text-muted-foreground">
                    2024/2025 - Second Trimester
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Upcoming Exams
            </CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{upcomingExams.length}</div>
            <p className="text-xs text-muted-foreground">
              Scheduled for this semester
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Upcoming Examinations</CardTitle>
          <CardDescription>
            Your upcoming exams that require biometric verification.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="flex h-40 items-center justify-center">
              <p className="text-muted-foreground">Loading exam data...</p>
            </div>
          ) : upcomingExams.length > 0 ? (
            <div className="space-y-4">
              {upcomingExams.map((exam) => (
                <div
                  key={exam.id}
                  className="flex flex-col rounded-md border p-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="mb-2 sm:mb-0">
                    <h3 className="font-semibold">{exam.title}</h3>
                    <p className="text-sm text-muted-foreground">
                      {exam.courseCode}
                    </p>
                    <div className="mt-2 flex items-center text-sm">
                      <Clock className="mr-2 h-4 w-4 text-muted-foreground" />
                      <span>
                        {exam.date}, {exam.startTime} - {exam.endTime}
                      </span>
                    </div>
                    <div className="mt-1 flex items-center text-sm">
                      <Calendar className="mr-2 h-4 w-4 text-muted-foreground" />
                      <span>{exam.location}</span>
                    </div>
                  </div>
                  <div className="flex flex-col gap-2 sm:items-end">
                    <span className="inline-flex items-center rounded-full bg-yellow-100 px-2.5 py-0.5 text-xs font-medium text-yellow-800">
                      Biometric Required
                    </span>
                    <Button
                      size="sm"
                      className="mt-2"
                      onClick={() => navigate(`/verify?examId=${exam.id}`)}
                    >
                      Verify Now
                    </Button>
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
        <CardFooter className="flex justify-between">
          <Button variant="outline" onClick={() => navigate("/student/exams")}>
            View All Exams
          </Button>
          <Button onClick={() => navigate("/student/register")}>
            Course Registration
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}

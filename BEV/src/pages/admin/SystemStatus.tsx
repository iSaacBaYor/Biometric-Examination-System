import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Activity,
  Server,
  Database,
  Wifi,
  HardDrive,
  Cpu,
  MemoryStick,
  RefreshCw,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Clock,
  TrendingUp,
  TrendingDown,
  Users,
  Shield,
} from "lucide-react";

interface SystemMetric {
  name: string;
  value: number;
  unit: string;
  status: "healthy" | "warning" | "critical";
  icon: React.ReactNode;
  description: string;
  threshold: { warning: number; critical: number };
}

interface ServiceStatus {
  name: string;
  status: "operational" | "degraded" | "outage";
  uptime: number;
  responseTime: number;
  lastCheck: string;
  description: string;
}

export default function SystemStatus() {
  const [refreshInterval, setRefreshInterval] = useState("30");
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [lastUpdate, setLastUpdate] = useState(new Date());
  const [timeRange, setTimeRange] = useState("1h");

  const systemMetrics: SystemMetric[] = [
    {
      name: "CPU Usage",
      value: 45,
      unit: "%",
      status: "healthy",
      icon: <Cpu className="h-4 w-4" />,
      description: "Average CPU utilization across all cores",
      threshold: { warning: 70, critical: 90 },
    },
    {
      name: "Memory Usage",
      value: 68,
      unit: "%",
      status: "warning",
      icon: <MemoryStick className="h-4 w-4" />,
      description: "System memory utilization",
      threshold: { warning: 80, critical: 95 },
    },
    {
      name: "Disk Usage",
      value: 82,
      unit: "%",
      status: "warning",
      icon: <HardDrive className="h-4 w-4" />,
      description: "Primary disk space utilization",
      threshold: { warning: 80, critical: 95 },
    },
    {
      name: "Network I/O",
      value: 234,
      unit: "MB/s",
      status: "healthy",
      icon: <Wifi className="h-4 w-4" />,
      description: "Network input/output throughput",
      threshold: { warning: 500, critical: 1000 },
    },
  ];

  const services: ServiceStatus[] = [
    {
      name: "Web Application",
      status: "operational",
      uptime: 99.98,
      responseTime: 245,
      lastCheck: "30 seconds ago",
      description: "Main BEVS web interface",
    },
    {
      name: "API Services",
      status: "operational",
      uptime: 99.95,
      responseTime: 120,
      lastCheck: "1 minute ago",
      description: "Backend API endpoints",
    },
    {
      name: "Database",
      status: "operational",
      uptime: 99.99,
      responseTime: 45,
      lastCheck: "1 minute ago",
      description: "PostgreSQL database cluster",
    },
    {
      name: "Authentication",
      status: "operational",
      uptime: 99.97,
      responseTime: 180,
      lastCheck: "2 minutes ago",
      description: "JWT authentication service",
    },
    {
      name: "Biometric Processing",
      status: "degraded",
      uptime: 98.2,
      responseTime: 890,
      lastCheck: "30 seconds ago",
      description: "Face recognition and verification",
    },
    {
      name: "File Storage",
      status: "operational",
      uptime: 99.99,
      responseTime: 95,
      lastCheck: "1 minute ago",
      description: "Document and image storage",
    },
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "operational":
      case "healthy":
        return (
          <Badge className="bg-green-100 text-green-800">
            <CheckCircle className="mr-1 h-3 w-3" />
            Operational
          </Badge>
        );
      case "degraded":
      case "warning":
        return (
          <Badge className="bg-yellow-100 text-yellow-800">
            <AlertTriangle className="mr-1 h-3 w-3" />
            {status === "degraded" ? "Degraded" : "Warning"}
          </Badge>
        );
      case "outage":
      case "critical":
        return (
          <Badge variant="destructive">
            <XCircle className="mr-1 h-3 w-3" />
            {status === "outage" ? "Outage" : "Critical"}
          </Badge>
        );
      default:
        return <Badge variant="outline">Unknown</Badge>;
    }
  };

  const getProgressColor = (status: string) => {
    switch (status) {
      case "healthy":
        return "bg-green-600";
      case "warning":
        return "bg-yellow-600";
      case "critical":
        return "bg-red-600";
      default:
        return "bg-gray-600";
    }
  };

  const handleRefresh = async () => {
    setIsRefreshing(true);
    // Simulate refresh delay
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setLastUpdate(new Date());
    setIsRefreshing(false);
  };

  // Auto-refresh functionality
  useEffect(() => {
    if (refreshInterval === "off") return;

    const interval = setInterval(
      () => {
        setLastUpdate(new Date());
      },
      parseInt(refreshInterval) * 1000,
    );

    return () => clearInterval(interval);
  }, [refreshInterval]);

  const overallStatus = services.every((s) => s.status === "operational")
    ? "operational"
    : services.some((s) => s.status === "outage")
      ? "outage"
      : "degraded";

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">System Status</h2>
          <p className="text-muted-foreground">
            Real-time monitoring of system health and performance
          </p>
        </div>

        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <label className="text-sm font-medium">Auto-refresh:</label>
            <Select value={refreshInterval} onValueChange={setRefreshInterval}>
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="off">Off</SelectItem>
                <SelectItem value="30">30s</SelectItem>
                <SelectItem value="60">1m</SelectItem>
                <SelectItem value="300">5m</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button onClick={handleRefresh} disabled={isRefreshing}>
            <RefreshCw
              className={`mr-2 h-4 w-4 ${isRefreshing ? "animate-spin" : ""}`}
            />
            Refresh
          </Button>
        </div>
      </div>

      {/* Overall Status */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span className="flex items-center">
              <Activity className="mr-2 h-5 w-5" />
              Overall System Status
            </span>
            {getStatusBadge(overallStatus)}
          </CardTitle>
          <CardDescription>
            Last updated: {lastUpdate.toLocaleString()}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">
                {services.filter((s) => s.status === "operational").length}
              </div>
              <div className="text-sm text-muted-foreground">
                Services Operational
              </div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-yellow-600">
                {services.filter((s) => s.status === "degraded").length}
              </div>
              <div className="text-sm text-muted-foreground">
                Services Degraded
              </div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-red-600">
                {services.filter((s) => s.status === "outage").length}
              </div>
              <div className="text-sm text-muted-foreground">Services Down</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">99.2%</div>
              <div className="text-sm text-muted-foreground">
                Overall Uptime
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* System Metrics */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Server className="mr-2 h-5 w-5" />
            System Metrics
          </CardTitle>
          <CardDescription>Real-time performance indicators</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {systemMetrics.map((metric, index) => (
              <Card key={index}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      {metric.icon}
                      <span className="font-medium">{metric.name}</span>
                    </div>
                    {getStatusBadge(metric.status)}
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-bold">
                        {metric.value}
                        {metric.unit}
                      </span>
                      {metric.value > metric.threshold.warning ? (
                        <TrendingUp className="h-4 w-4 text-red-600" />
                      ) : (
                        <TrendingDown className="h-4 w-4 text-green-600" />
                      )}
                    </div>
                    <Progress
                      value={
                        metric.unit === "%"
                          ? metric.value
                          : (metric.value / metric.threshold.critical) * 100
                      }
                      className="h-2"
                    />
                    <p className="text-xs text-muted-foreground">
                      {metric.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Service Status */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Shield className="mr-2 h-5 w-5" />
            Service Status
          </CardTitle>
          <CardDescription>
            Individual service health and performance
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {services.map((service, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-4 border rounded-lg"
              >
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-medium">{service.name}</h3>
                    {getStatusBadge(service.status)}
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">
                    {service.description}
                  </p>
                  <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                    <span className="flex items-center">
                      <Clock className="mr-1 h-3 w-3" />
                      {service.lastCheck}
                    </span>
                    <span>Uptime: {service.uptime}%</span>
                    <span>Response: {service.responseTime}ms</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-medium">
                    {service.responseTime}ms
                  </div>
                  <div className="text-xs text-muted-foreground">
                    avg response
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Active Users */}
      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Users className="mr-2 h-5 w-5" />
              Active Users
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span>Total Active Sessions</span>
                <span className="text-2xl font-bold">247</span>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Students</span>
                  <span>189 (76%)</span>
                </div>
                <Progress value={76} className="h-2" />
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Invigilators</span>
                  <span>42 (17%)</span>
                </div>
                <Progress value={17} className="h-2" />
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Administrators</span>
                  <span>16 (7%)</span>
                </div>
                <Progress value={7} className="h-2" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Database className="mr-2 h-5 w-5" />
              Database Status
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span>Connection Pool</span>
                <Badge className="bg-green-100 text-green-800">Healthy</Badge>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Active Connections</span>
                  <span>45/100</span>
                </div>
                <Progress value={45} className="h-2" />
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Query Performance</span>
                  <span>Avg 23ms</span>
                </div>
                <Progress value={85} className="h-2" />
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Cache Hit Rate</span>
                  <span>94.2%</span>
                </div>
                <Progress value={94} className="h-2" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Incidents */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Incidents</CardTitle>
          <CardDescription>
            Latest system incidents and resolutions
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-start space-x-3 p-3 border border-yellow-200 bg-yellow-50 rounded">
              <AlertTriangle className="h-5 w-5 text-yellow-600 mt-0.5" />
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <h3 className="font-medium">Biometric Service Degradation</h3>
                  <Badge className="bg-yellow-100 text-yellow-800">
                    Investigating
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground mt-1">
                  Increased response times for face verification API. Team is
                  investigating.
                </p>
                <p className="text-xs text-muted-foreground mt-2">
                  Started: 2 hours ago • Last update: 15 minutes ago
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-3 p-3 border border-green-200 bg-green-50 rounded">
              <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <h3 className="font-medium">Database Maintenance Complete</h3>
                  <Badge className="bg-green-100 text-green-800">
                    Resolved
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground mt-1">
                  Scheduled database optimization completed successfully.
                  Performance improved.
                </p>
                <p className="text-xs text-muted-foreground mt-2">
                  Resolved: 6 hours ago • Duration: 30 minutes
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

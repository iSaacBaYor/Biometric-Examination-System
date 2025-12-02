import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import {
  Settings as SettingsIcon,
  Shield,
  Bell,
  Database,
  Users,
  Clock,
  Key,
  Download,
  Upload,
  RefreshCw,
  Save,
  AlertTriangle,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface SystemSettings {
  // General Settings
  systemName: string;
  systemVersion: string;
  maintenanceMode: boolean;
  maxLoginAttempts: number;
  sessionTimeout: number;

  // Security Settings
  requireTwoFactor: boolean;
  passwordMinLength: number;
  passwordRequireSpecial: boolean;
  biometricThreshold: number;

  // Notification Settings
  emailNotifications: boolean;
  smsNotifications: boolean;
  examReminders: boolean;
  systemAlerts: boolean;

  // Exam Settings
  maxExamDuration: number;
  verificationRetries: number;
  autoSubmitOnTimeout: boolean;
  allowLateSubmission: boolean;
  lateSubmissionPenalty: number;

  // Data Settings
  dataRetentionPeriod: number;
  autoBackup: boolean;
  backupFrequency: string;
  logLevel: string;
}

const defaultSettings: SystemSettings = {
  systemName: "BEVS - Biometric Exam Verification System",
  systemVersion: "1.0.0",
  maintenanceMode: false,
  maxLoginAttempts: 3,
  sessionTimeout: 30,
  requireTwoFactor: false,
  passwordMinLength: 8,
  passwordRequireSpecial: true,
  biometricThreshold: 85,
  emailNotifications: true,
  smsNotifications: false,
  examReminders: true,
  systemAlerts: true,
  maxExamDuration: 180,
  verificationRetries: 3,
  autoSubmitOnTimeout: true,
  allowLateSubmission: false,
  lateSubmissionPenalty: 10,
  dataRetentionPeriod: 365,
  autoBackup: true,
  backupFrequency: "daily",
  logLevel: "info",
};

export default function Settings() {
  const [settings, setSettings] = useState<SystemSettings>(defaultSettings);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSave = async () => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));

      toast({
        title: "Settings saved",
        description: "Your system settings have been updated successfully.",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to save settings. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setSettings(defaultSettings);
    toast({
      title: "Settings reset",
      description: "All settings have been reset to default values.",
    });
  };

  const handleExportSettings = () => {
    const dataStr = JSON.stringify(settings, null, 2);
    const dataBlob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "bevs-settings.json";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    toast({
      title: "Settings exported",
      description: "Settings have been exported successfully.",
    });
  };

  const updateSetting = (key: keyof SystemSettings, value: any) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Settings</h2>
          <p className="text-muted-foreground">
            Configure system settings and preferences
          </p>
        </div>

        <div className="flex gap-2">
          <Button variant="outline" onClick={handleExportSettings}>
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="outline">
                <RefreshCw className="mr-2 h-4 w-4" />
                Reset to Defaults
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Reset all settings?</AlertDialogTitle>
                <AlertDialogDescription>
                  This action will reset all settings to their default values.
                  This cannot be undone.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction onClick={handleReset}>
                  Reset Settings
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
          <Button onClick={handleSave} disabled={isLoading}>
            <Save className="mr-2 h-4 w-4" />
            {isLoading ? "Saving..." : "Save Changes"}
          </Button>
        </div>
      </div>

      <div className="grid gap-6">
        {/* General Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <SettingsIcon className="h-5 w-5" />
              General Settings
            </CardTitle>
            <CardDescription>
              Basic system configuration and preferences
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="systemName">System Name</Label>
                <Input
                  id="systemName"
                  value={settings.systemName}
                  onChange={(e) => updateSetting("systemName", e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="systemVersion">Version</Label>
                <Input
                  id="systemVersion"
                  value={settings.systemVersion}
                  onChange={(e) =>
                    updateSetting("systemVersion", e.target.value)
                  }
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="maxLoginAttempts">Max Login Attempts</Label>
                <Input
                  id="maxLoginAttempts"
                  type="number"
                  min={1}
                  max={10}
                  value={settings.maxLoginAttempts}
                  onChange={(e) =>
                    updateSetting("maxLoginAttempts", parseInt(e.target.value))
                  }
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="sessionTimeout">
                  Session Timeout (minutes)
                </Label>
                <Input
                  id="sessionTimeout"
                  type="number"
                  min={5}
                  max={480}
                  value={settings.sessionTimeout}
                  onChange={(e) =>
                    updateSetting("sessionTimeout", parseInt(e.target.value))
                  }
                />
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Maintenance Mode</Label>
                <p className="text-sm text-muted-foreground">
                  Enable maintenance mode to prevent user access
                </p>
              </div>
              <Switch
                checked={settings.maintenanceMode}
                onCheckedChange={(checked) =>
                  updateSetting("maintenanceMode", checked)
                }
              />
            </div>
          </CardContent>
        </Card>

        {/* Security Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5" />
              Security Settings
            </CardTitle>
            <CardDescription>
              Configure security policies and authentication settings
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="passwordMinLength">
                  Minimum Password Length
                </Label>
                <Input
                  id="passwordMinLength"
                  type="number"
                  min={6}
                  max={32}
                  value={settings.passwordMinLength}
                  onChange={(e) =>
                    updateSetting("passwordMinLength", parseInt(e.target.value))
                  }
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="biometricThreshold">
                  Biometric Threshold (%)
                </Label>
                <Input
                  id="biometricThreshold"
                  type="number"
                  min={50}
                  max={99}
                  value={settings.biometricThreshold}
                  onChange={(e) =>
                    updateSetting(
                      "biometricThreshold",
                      parseInt(e.target.value),
                    )
                  }
                />
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Two-Factor Authentication</Label>
                  <p className="text-sm text-muted-foreground">
                    Require 2FA for all user accounts
                  </p>
                </div>
                <Switch
                  checked={settings.requireTwoFactor}
                  onCheckedChange={(checked) =>
                    updateSetting("requireTwoFactor", checked)
                  }
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Require Special Characters</Label>
                  <p className="text-sm text-muted-foreground">
                    Passwords must include special characters
                  </p>
                </div>
                <Switch
                  checked={settings.passwordRequireSpecial}
                  onCheckedChange={(checked) =>
                    updateSetting("passwordRequireSpecial", checked)
                  }
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Notification Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="h-5 w-5" />
              Notification Settings
            </CardTitle>
            <CardDescription>
              Configure notification preferences and alerts
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Email Notifications</Label>
                  <p className="text-sm text-muted-foreground">
                    Send notifications via email
                  </p>
                </div>
                <Switch
                  checked={settings.emailNotifications}
                  onCheckedChange={(checked) =>
                    updateSetting("emailNotifications", checked)
                  }
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>SMS Notifications</Label>
                  <p className="text-sm text-muted-foreground">
                    Send notifications via SMS
                  </p>
                </div>
                <Switch
                  checked={settings.smsNotifications}
                  onCheckedChange={(checked) =>
                    updateSetting("smsNotifications", checked)
                  }
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Exam Reminders</Label>
                  <p className="text-sm text-muted-foreground">
                    Send exam reminder notifications
                  </p>
                </div>
                <Switch
                  checked={settings.examReminders}
                  onCheckedChange={(checked) =>
                    updateSetting("examReminders", checked)
                  }
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>System Alerts</Label>
                  <p className="text-sm text-muted-foreground">
                    Send system status and error alerts
                  </p>
                </div>
                <Switch
                  checked={settings.systemAlerts}
                  onCheckedChange={(checked) =>
                    updateSetting("systemAlerts", checked)
                  }
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Exam Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              Exam Settings
            </CardTitle>
            <CardDescription>
              Configure exam behavior and policies
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="maxExamDuration">
                  Max Exam Duration (minutes)
                </Label>
                <Input
                  id="maxExamDuration"
                  type="number"
                  min={30}
                  max={480}
                  value={settings.maxExamDuration}
                  onChange={(e) =>
                    updateSetting("maxExamDuration", parseInt(e.target.value))
                  }
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="verificationRetries">
                  Verification Retries
                </Label>
                <Input
                  id="verificationRetries"
                  type="number"
                  min={1}
                  max={10}
                  value={settings.verificationRetries}
                  onChange={(e) =>
                    updateSetting(
                      "verificationRetries",
                      parseInt(e.target.value),
                    )
                  }
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lateSubmissionPenalty">
                  Late Submission Penalty (%)
                </Label>
                <Input
                  id="lateSubmissionPenalty"
                  type="number"
                  min={0}
                  max={100}
                  value={settings.lateSubmissionPenalty}
                  onChange={(e) =>
                    updateSetting(
                      "lateSubmissionPenalty",
                      parseInt(e.target.value),
                    )
                  }
                />
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Auto-submit on Timeout</Label>
                  <p className="text-sm text-muted-foreground">
                    Automatically submit exams when time expires
                  </p>
                </div>
                <Switch
                  checked={settings.autoSubmitOnTimeout}
                  onCheckedChange={(checked) =>
                    updateSetting("autoSubmitOnTimeout", checked)
                  }
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Allow Late Submission</Label>
                  <p className="text-sm text-muted-foreground">
                    Allow students to submit after deadline
                  </p>
                </div>
                <Switch
                  checked={settings.allowLateSubmission}
                  onCheckedChange={(checked) =>
                    updateSetting("allowLateSubmission", checked)
                  }
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Data Management */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Database className="h-5 w-5" />
              Data Management
            </CardTitle>
            <CardDescription>
              Configure data retention and backup policies
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="dataRetentionPeriod">
                  Data Retention Period (days)
                </Label>
                <Input
                  id="dataRetentionPeriod"
                  type="number"
                  min={30}
                  max={2555}
                  value={settings.dataRetentionPeriod}
                  onChange={(e) =>
                    updateSetting(
                      "dataRetentionPeriod",
                      parseInt(e.target.value),
                    )
                  }
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="backupFrequency">Backup Frequency</Label>
                <Select
                  value={settings.backupFrequency}
                  onValueChange={(value) =>
                    updateSetting("backupFrequency", value)
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="hourly">Hourly</SelectItem>
                    <SelectItem value="daily">Daily</SelectItem>
                    <SelectItem value="weekly">Weekly</SelectItem>
                    <SelectItem value="monthly">Monthly</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="logLevel">Log Level</Label>
                <Select
                  value={settings.logLevel}
                  onValueChange={(value) => updateSetting("logLevel", value)}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="error">Error</SelectItem>
                    <SelectItem value="warn">Warning</SelectItem>
                    <SelectItem value="info">Info</SelectItem>
                    <SelectItem value="debug">Debug</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Auto Backup</Label>
                <p className="text-sm text-muted-foreground">
                  Automatically backup system data
                </p>
              </div>
              <Switch
                checked={settings.autoBackup}
                onCheckedChange={(checked) =>
                  updateSetting("autoBackup", checked)
                }
              />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

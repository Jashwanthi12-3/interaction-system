import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Briefcase, User, FileText, LogOut, Upload } from "lucide-react";
import { toast } from "sonner";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { dummyStudent, dummyApplications } from "@/data/dummyData";

const StudentDashboard = () => {
  const navigate = useNavigate();
  const [student] = useState(dummyStudent);
  const [applications] = useState(dummyApplications);

  const handleLogout = () => {
    toast.success("Logged out successfully");
    navigate("/");
  };

  const getStatusBadge = (status) => {
    const variants = {
      pending: "secondary",
      shortlisted: "default",
      rejected: "destructive",
      selected: "default"
    };
    return <Badge variant={variants[status] || "default"}>{status}</Badge>;
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Student Dashboard</h1>
            <p className="text-muted-foreground">Welcome back, {student.name}!</p>
          </div>
          <Button variant="outline" onClick={handleLogout} className="gap-2">
            <LogOut className="h-4 w-4" />
            Logout
          </Button>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {/* Profile Card */}
          <Card className="md:col-span-1">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="h-5 w-5 text-primary" />
                Profile
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <Label className="text-sm text-muted-foreground">Name</Label>
                <p className="font-medium">{student.name}</p>
              </div>
              <div>
                <Label className="text-sm text-muted-foreground">Roll Number</Label>
                <p className="font-medium">{student.rollNo}</p>
              </div>
              <div>
                <Label className="text-sm text-muted-foreground">Department</Label>
                <p className="font-medium">{student.department}</p>
              </div>
              <div>
                <Label className="text-sm text-muted-foreground">CGPA</Label>
                <p className="font-medium">{student.cgpa}</p>
              </div>
              <Button variant="outline" className="w-full mt-4">Edit Profile</Button>
            </CardContent>
          </Card>

          {/* Resume Upload Card */}
          <Card className="md:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-primary" />
                Resume
              </CardTitle>
              <CardDescription>Upload and manage your resume</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary transition-colors">
                <Upload className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-sm text-muted-foreground mb-2">Click to upload or drag and drop</p>
                <p className="text-xs text-muted-foreground">PDF, DOC, DOCX (Max 5MB)</p>
                <Input type="file" className="mt-4" accept=".pdf,.doc,.docx" />
              </div>
              {student.resumeUrl && (
                <div className="flex items-center justify-between p-3 bg-secondary/30 rounded-lg">
                  <span className="text-sm">Current Resume: resume.pdf</span>
                  <Button variant="ghost" size="sm">View</Button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Applications Section */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Briefcase className="h-5 w-5 text-primary" />
              My Applications
            </CardTitle>
            <CardDescription>Track your job applications</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {applications.map((app) => (
                <div key={app.id} className="flex items-center justify-between p-4 border border-border rounded-lg hover:shadow-md transition-shadow">
                  <div className="flex-1">
                    <h4 className="font-semibold text-foreground">{app.jobTitle}</h4>
                    <p className="text-sm text-muted-foreground">{app.company}</p>
                    <p className="text-xs text-muted-foreground mt-1">Applied: {app.appliedDate}</p>
                  </div>
                  <div className="text-right">
                    {getStatusBadge(app.status)}
                  </div>
                </div>
              ))}
            </div>
            <Button className="w-full mt-6" onClick={() => navigate("/jobs")}>
              Browse More Jobs
            </Button>
          </CardContent>
        </Card>
      </div>
      <Footer />
    </div>
  );
};

export default StudentDashboard;

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Briefcase, Users, Plus, LogOut, CheckCircle, XCircle } from "lucide-react";
import { toast } from "sonner";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const CompanyDashboard = () => {
  const navigate = useNavigate();
  const [isPostJobOpen, setIsPostJobOpen] = useState(false);

  const handleLogout = () => {
    toast.success("Logged out successfully");
    navigate("/");
  };

  const handlePostJob = (e) => {
    e.preventDefault();
    toast.success("Job posted successfully!");
    setIsPostJobOpen(false);
  };

  const dummyApplicants = [
    { id: 1, name: "John Doe", rollNo: "CS-2024-001", cgpa: "3.8", status: "pending" },
    { id: 2, name: "Jane Smith", rollNo: "CS-2024-002", cgpa: "3.9", status: "pending" },
    { id: 3, name: "Mike Johnson", rollNo: "CS-2024-003", cgpa: "3.7", status: "shortlisted" }
  ];

  const handleShortlist = (id) => {
    toast.success("Candidate shortlisted!");
  };

  const handleReject = (id) => {
    toast.error("Candidate rejected");
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Company Dashboard</h1>
            <p className="text-muted-foreground">Manage your job postings and applicants</p>
          </div>
          <Button variant="outline" onClick={handleLogout} className="gap-2">
            <LogOut className="h-4 w-4" />
            Logout
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Active Jobs</p>
                  <p className="text-3xl font-bold text-foreground">8</p>
                </div>
                <Briefcase className="h-10 w-10 text-primary" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Applicants</p>
                  <p className="text-3xl font-bold text-foreground">142</p>
                </div>
                <Users className="h-10 w-10 text-primary" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Shortlisted</p>
                  <p className="text-3xl font-bold text-foreground">32</p>
                </div>
                <CheckCircle className="h-10 w-10 text-primary" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Post New Job */}
        <Card className="mb-8">
          <CardHeader>
            <div className="flex justify-between items-center">
              <div>
                <CardTitle>Job Postings</CardTitle>
                <CardDescription>Create and manage your job listings</CardDescription>
              </div>
              <Dialog open={isPostJobOpen} onOpenChange={setIsPostJobOpen}>
                <DialogTrigger asChild>
                  <Button className="gap-2">
                    <Plus className="h-4 w-4" />
                    Post New Job
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle>Post New Job</DialogTitle>
                    <DialogDescription>Fill in the details for your job posting</DialogDescription>
                  </DialogHeader>
                  <form onSubmit={handlePostJob} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="title">Job Title</Label>
                      <Input id="title" placeholder="Software Engineer" required />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="location">Location</Label>
                        <Input id="location" placeholder="San Francisco, CA" required />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="type">Job Type</Label>
                        <Input id="type" placeholder="Full-time" required />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="salary">Salary Range</Label>
                      <Input id="salary" placeholder="$90,000 - $120,000" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="description">Description</Label>
                      <Textarea id="description" placeholder="Job description..." required rows={4} />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="requirements">Requirements</Label>
                      <Textarea id="requirements" placeholder="List requirements..." required rows={4} />
                    </div>
                    <Button type="submit" className="w-full">Post Job</Button>
                  </form>
                </DialogContent>
              </Dialog>
            </div>
          </CardHeader>
        </Card>

        {/* Applicants Table */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Applicants</CardTitle>
            <CardDescription>Review and manage candidate applications</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {dummyApplicants.map((applicant) => (
                <div key={applicant.id} className="flex items-center justify-between p-4 border border-border rounded-lg hover:shadow-md transition-shadow">
                  <div className="flex-1">
                    <h4 className="font-semibold text-foreground">{applicant.name}</h4>
                    <p className="text-sm text-muted-foreground">Roll No: {applicant.rollNo}</p>
                    <p className="text-sm text-muted-foreground">CGPA: {applicant.cgpa}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    {applicant.status === "pending" ? (
                      <>
                        <Button size="sm" onClick={() => handleShortlist(applicant.id)} className="gap-1">
                          <CheckCircle className="h-4 w-4" />
                          Shortlist
                        </Button>
                        <Button size="sm" variant="destructive" onClick={() => handleReject(applicant.id)} className="gap-1">
                          <XCircle className="h-4 w-4" />
                          Reject
                        </Button>
                      </>
                    ) : (
                      <Badge>{applicant.status}</Badge>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
      <Footer />
    </div>
  );
};

export default CompanyDashboard;


import { useState } from 'react';
import Layout from '../components/Layout';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table';
import { Badge } from '../components/ui/badge';
import { Input } from '../components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { useToast } from '../hooks/use-toast';
import { 
  Users, 
  Calendar, 
  DollarSign, 
  TrendingUp, 
  Search, 
  Eye, 
  Check, 
  X,
  BarChart3,
  Globe
} from 'lucide-react';

interface ArtistSubmission {
  id: string;
  name: string;
  category: string;
  location: string;
  feeRange: string;
  status: 'pending' | 'approved' | 'rejected';
  submittedDate: string;
  languages: string[];
}

const Dashboard = () => {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  // Mock data for artist submissions
  const [submissions, setSubmissions] = useState<ArtistSubmission[]>([
    {
      id: '1',
      name: 'Sarah Johnson',
      category: 'Singer',
      location: 'New York, USA',
      feeRange: '$1000-$2500',
      status: 'pending',
      submittedDate: '2025-06-20',
      languages: ['English', 'Spanish']
    },
    {
      id: '2',
      name: 'Miguel Rodriguez',
      category: 'Dancer',
      location: 'Los Angeles, USA',
      feeRange: '$500-$1000',
      status: 'approved',
      submittedDate: '2025-06-18',
      languages: ['English', 'Spanish']
    },
    {
      id: '3',
      name: 'Priya Sharma',
      category: 'DJ',
      location: 'Mumbai, India',
      feeRange: '$2500-$5000',
      status: 'pending',
      submittedDate: '2025-06-22',
      languages: ['English', 'Hindi']
    },
    {
      id: '4',
      name: 'John Smith',
      category: 'Comedian',
      location: 'London, UK',
      feeRange: '$1000-$2500',
      status: 'rejected',
      submittedDate: '2025-06-15',
      languages: ['English']
    }
  ]);

  const filteredSubmissions = submissions.filter(submission => {
    const matchesSearch = submission.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         submission.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         submission.location.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || submission.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const handleApprove = (id: string) => {
    setSubmissions(submissions.map(sub => 
      sub.id === id ? { ...sub, status: 'approved' as const } : sub
    ));
    toast({
      title: "Artist Approved",
      description: "The artist has been approved and added to the platform.",
    });
  };

  const handleReject = (id: string) => {
    setSubmissions(submissions.map(sub => 
      sub.id === id ? { ...sub, status: 'rejected' as const } : sub
    ));
    toast({
      title: "Artist Rejected",
      description: "The artist application has been rejected.",
      variant: "destructive",
    });
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'approved':
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-200">Approved</Badge>;
      case 'rejected':
        return <Badge className="bg-red-100 text-red-800 hover:bg-red-200">Rejected</Badge>;
      default:
        return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-200">Pending</Badge>;
    }
  };

  // Stats
  const totalSubmissions = submissions.length;
  const pendingSubmissions = submissions.filter(s => s.status === 'pending').length;
  const approvedSubmissions = submissions.filter(s => s.status === 'approved').length;
  const rejectedSubmissions = submissions.filter(s => s.status === 'rejected').length;

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* 3D Header */}
          <div className="mb-8 text-center transform hover:scale-105 transition-transform duration-300">
            <div className="relative">
              <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-slate-600 via-blue-600 to-indigo-600 bg-clip-text text-transparent mb-4">
                Manager Dashboard
              </h1>
              <div className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-r from-blue-400 to-indigo-400 rounded-full opacity-60 animate-pulse"></div>
              <div className="absolute -bottom-1 -left-1 w-4 h-4 bg-gradient-to-r from-indigo-400 to-purple-400 rounded-full opacity-40 animate-bounce"></div>
            </div>
            <p className="text-xl text-gray-600">
              Manage artist applications and platform analytics
            </p>
          </div>

          {/* 3D Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card className="shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 hover:rotate-1 bg-gradient-to-br from-blue-500 to-blue-600 text-white border-0">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Submissions</CardTitle>
                <Users className="h-6 w-6" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{totalSubmissions}</div>
                <p className="text-xs text-blue-100 mt-1">
                  +12% from last month
                </p>
              </CardContent>
            </Card>

            <Card className="shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 hover:-rotate-1 bg-gradient-to-br from-yellow-500 to-orange-500 text-white border-0">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Pending Review</CardTitle>
                <Calendar className="h-6 w-6" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{pendingSubmissions}</div>
                <p className="text-xs text-yellow-100 mt-1">
                  Need your attention
                </p>
              </CardContent>
            </Card>

            <Card className="shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 hover:rotate-1 bg-gradient-to-br from-green-500 to-emerald-500 text-white border-0">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Approved</CardTitle>
                <Check className="h-6 w-6" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{approvedSubmissions}</div>
                <p className="text-xs text-green-100 mt-1">
                  Active on platform
                </p>
              </CardContent>
            </Card>

            <Card className="shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 hover:-rotate-1 bg-gradient-to-br from-purple-500 to-indigo-500 text-white border-0">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Approval Rate</CardTitle>
                <TrendingUp className="h-6 w-6" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">
                  {totalSubmissions > 0 ? Math.round((approvedSubmissions / totalSubmissions) * 100) : 0}%
                </div>
                <p className="text-xs text-purple-100 mt-1">
                  Platform quality metric
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Filters and Search */}
          <Card className="shadow-xl hover:shadow-2xl transition-all duration-300 bg-white/80 backdrop-blur-sm border-0 mb-8">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <BarChart3 className="w-6 h-6 text-blue-600" />
                <span>Artist Submissions</span>
              </CardTitle>
              <CardDescription>
                Review and manage artist applications
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col md:flex-row gap-4 mb-6">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                  <Input
                    placeholder="Search artists, categories, or locations..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 shadow-md focus:shadow-lg transition-shadow duration-200"
                  />
                </div>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-full md:w-48 shadow-md focus:shadow-lg transition-shadow duration-200">
                    <SelectValue placeholder="Filter by status" />
                  </SelectTrigger>
                  <SelectContent className="bg-white">
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="approved">Approved</SelectItem>
                    <SelectItem value="rejected">Rejected</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* 3D Table */}
              <div className="rounded-lg overflow-hidden shadow-2xl bg-white">
                <Table>
                  <TableHeader className="bg-gradient-to-r from-slate-100 to-gray-100">
                    <TableRow>
                      <TableHead className="font-semibold">Artist Name</TableHead>
                      <TableHead className="font-semibold">Category</TableHead>
                      <TableHead className="font-semibold">Location</TableHead>
                      <TableHead className="font-semibold">Fee Range</TableHead>
                      <TableHead className="font-semibold">Languages</TableHead>
                      <TableHead className="font-semibold">Status</TableHead>
                      <TableHead className="font-semibold">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredSubmissions.map((submission) => (
                      <TableRow 
                        key={submission.id}
                        className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-all duration-200"
                      >
                        <TableCell className="font-medium">{submission.name}</TableCell>
                        <TableCell>
                          <Badge variant="outline" className="shadow-sm">
                            {submission.category}
                          </Badge>
                        </TableCell>
                        <TableCell className="flex items-center space-x-1">
                          <Globe className="w-4 h-4 text-gray-400" />
                          <span>{submission.location}</span>
                        </TableCell>
                        <TableCell className="font-medium text-green-600">
                          {submission.feeRange}
                        </TableCell>
                        <TableCell>
                          <div className="flex flex-wrap gap-1">
                            {submission.languages.map((lang) => (
                              <Badge key={lang} variant="secondary" className="text-xs">
                                {lang}
                              </Badge>
                            ))}
                          </div>
                        </TableCell>
                        <TableCell>
                          {getStatusBadge(submission.status)}
                        </TableCell>
                        <TableCell>
                          <div className="flex space-x-2">
                            <Button size="sm" variant="outline" className="shadow-md hover:shadow-lg transition-shadow">
                              <Eye className="w-4 h-4" />
                            </Button>
                            {submission.status === 'pending' && (
                              <>
                                <Button 
                                  size="sm" 
                                  onClick={() => handleApprove(submission.id)}
                                  className="bg-green-600 hover:bg-green-700 shadow-md hover:shadow-lg transition-all"
                                >
                                  <Check className="w-4 h-4" />
                                </Button>
                                <Button 
                                  size="sm" 
                                  variant="destructive"
                                  onClick={() => handleReject(submission.id)}
                                  className="shadow-md hover:shadow-lg transition-shadow"
                                >
                                  <X className="w-4 h-4" />
                                </Button>
                              </>
                            )}
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              {filteredSubmissions.length === 0 && (
                <div className="text-center py-12">
                  <div className="text-gray-400 text-6xl mb-4">📊</div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">No submissions found</h3>
                  <p className="text-gray-600">
                    Try adjusting your search criteria or filters
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
};

export default Dashboard;

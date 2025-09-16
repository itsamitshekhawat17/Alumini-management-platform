"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  Search, 
  UserCheck, 
  Building2, 
  MapPin,
  MessageCircle,
  Star,
  Users,
  Target,
  BookOpen,
  Filter
} from "lucide-react";
import Link from "next/link";
import alumniData from "@/data/alumni.json";

export default function MentorshipPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedArea, setSelectedArea] = useState("all");
  const [selectedCompany, setSelectedCompany] = useState("all");
  const [requestDialogOpen, setRequestDialogOpen] = useState(false);
  const [selectedMentor, setSelectedMentor] = useState<string | null>(null);
  const [requestMessage, setRequestMessage] = useState("");

  // Filter only mentors
  const mentors = alumniData.filter(alumni => alumni.isMentor);

  // Get unique mentorship areas and companies for mentors
  const mentorshipAreas = [...new Set(mentors.flatMap(mentor => mentor.mentorshipAreas))].sort();
  const mentorCompanies = [...new Set(mentors.map(mentor => mentor.company))].sort();

  // Filter mentors based on search and filters
  const filteredMentors = useMemo(() => {
    return mentors.filter(mentor => {
      const matchesSearch = 
        mentor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        mentor.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
        mentor.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
        mentor.mentorshipAreas.some(area => area.toLowerCase().includes(searchTerm.toLowerCase()));
      
      const matchesArea = selectedArea === "all" || mentor.mentorshipAreas.includes(selectedArea);
      const matchesCompany = selectedCompany === "all" || mentor.company === selectedCompany;

      return matchesSearch && matchesArea && matchesCompany;
    });
  }, [mentors, searchTerm, selectedArea, selectedCompany]);

  const handleRequestMentorship = (mentorId: string) => {
    setSelectedMentor(mentorId);
    setRequestDialogOpen(true);
  };

  const handleRequestSubmit = () => {
    // Simulate request submission
    setTimeout(() => {
      setRequestDialogOpen(false);
      setSelectedMentor(null);
      setRequestMessage("");
    }, 1000);
  };

  const clearFilters = () => {
    setSearchTerm("");
    setSelectedArea("all");
    setSelectedCompany("all");
  };

  const selectedMentorData = selectedMentor 
    ? mentors.find(m => m.id === selectedMentor) 
    : null;

  // Group mentors by mentorship area for overview
  const mentorshipStats = mentorshipAreas.map(area => ({
    area,
    count: mentors.filter(m => m.mentorshipAreas.includes(area)).length
  })).sort((a, b) => b.count - a.count);

  return (
    <div className="min-h-screen bg-gray-50/50">
      {/* Header Section */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                <UserCheck className="h-6 w-6 text-purple-600" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Alumni Mentorship</h1>
                <p className="text-gray-600">Connect with experienced alumni for career guidance</p>
              </div>
            </div>

            {/* Program Overview */}
            <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg p-6 mb-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                    <Users className="h-6 w-6 text-purple-600" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-purple-900">{mentors.length}</div>
                    <div className="text-sm text-purple-700">Active Mentors</div>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Target className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-blue-900">{mentorshipAreas.length}</div>
                    <div className="text-sm text-blue-700">Expertise Areas</div>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                    <BookOpen className="h-6 w-6 text-green-600" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-green-900">156</div>
                    <div className="text-sm text-green-700">Active Connections</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Search and Filters */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-end">
              {/* Search */}
              <div className="lg:col-span-5">
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search mentors by name, company, or expertise..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 h-12"
                  />
                </div>
              </div>

              {/* Mentorship Area Filter */}
              <div className="lg:col-span-3">
                <Select value={selectedArea} onValueChange={setSelectedArea}>
                  <SelectTrigger className="h-12">
                    <SelectValue placeholder="All Expertise Areas" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Expertise Areas</SelectItem>
                    {mentorshipAreas.map(area => (
                      <SelectItem key={area} value={area}>{area}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Company Filter */}
              <div className="lg:col-span-2">
                <Select value={selectedCompany} onValueChange={setSelectedCompany}>
                  <SelectTrigger className="h-12">
                    <SelectValue placeholder="All Companies" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Companies</SelectItem>
                    {mentorCompanies.map(company => (
                      <SelectItem key={company} value={company}>{company}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Clear Filters */}
              <div className="lg:col-span-2">
                <Button
                  variant="outline"
                  onClick={clearFilters}
                  className="w-full h-12"
                >
                  <Filter className="h-4 w-4 mr-2" />
                  Clear
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Results Summary */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-4">
                <span className="font-medium text-gray-900">
                  {filteredMentors.length} mentors available
                </span>
                {selectedArea !== "all" && (
                  <Badge variant="secondary" className="bg-purple-100 text-purple-700">
                    {selectedArea}
                  </Badge>
                )}
              </div>
            </div>

            {/* Mentor Cards */}
            {filteredMentors.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredMentors.map((mentor, index) => (
                  <motion.div
                    key={mentor.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                  >
                    <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
                      {/* Header with background */}
                      <div className="h-20 bg-gradient-to-r from-purple-500 to-blue-500 relative">
                        <div className="absolute -bottom-8 left-6">
                          <Avatar className="h-16 w-16 border-4 border-white shadow-lg">
                            <AvatarImage src={mentor.profileImage} alt={mentor.name} />
                            <AvatarFallback className="bg-purple-100 text-purple-600 font-semibold">
                              {mentor.name.split(' ').map(n => n[0]).join('')}
                            </AvatarFallback>
                          </Avatar>
                        </div>
                        <div className="absolute top-4 right-4 flex items-center space-x-1 bg-white/20 backdrop-blur-sm rounded-full px-3 py-1">
                          <Star className="h-4 w-4 text-yellow-300 fill-current" />
                          <span className="text-white text-sm font-medium">4.9</span>
                        </div>
                      </div>

                      <CardHeader className="pt-12 pb-4">
                        <div className="flex justify-between items-start">
                          <div>
                            <Link href={`/directory/${mentor.id}`}>
                              <CardTitle className="text-lg font-semibold text-gray-900 hover:text-purple-600 transition-colors cursor-pointer">
                                {mentor.name}
                              </CardTitle>
                            </Link>
                            <CardDescription className="text-sm font-medium text-gray-700 mb-1">
                              {mentor.role}
                            </CardDescription>
                            <div className="flex items-center text-sm text-gray-600">
                              <Building2 className="h-4 w-4 mr-1" />
                              {mentor.company}
                            </div>
                            <div className="flex items-center text-sm text-gray-600 mt-1">
                              <MapPin className="h-4 w-4 mr-1" />
                              {mentor.location}
                            </div>
                          </div>
                          <Badge className="bg-green-100 text-green-700 hover:bg-green-200">
                            Available
                          </Badge>
                        </div>
                      </CardHeader>

                      <CardContent className="pt-0">
                        {/* Bio */}
                        <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                          {mentor.bio}
                        </p>

                        {/* Expertise Areas */}
                        <div className="mb-4">
                          <h4 className="text-sm font-medium text-gray-700 mb-2">Expertise Areas:</h4>
                          <div className="flex flex-wrap gap-2">
                            {mentor.mentorshipAreas.map((area, idx) => (
                              <Badge key={idx} variant="outline" className="text-xs">
                                {area}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        {/* Achievements */}
                        {mentor.achievements.length > 0 && (
                          <div className="mb-4">
                            <h4 className="text-sm font-medium text-gray-700 mb-2">Key Achievements:</h4>
                            <ul className="text-xs text-gray-600 space-y-1">
                              {mentor.achievements.slice(0, 2).map((achievement, idx) => (
                                <li key={idx} className="flex items-start">
                                  <span className="w-1 h-1 bg-purple-400 rounded-full mt-2 mr-2 flex-shrink-0"></span>
                                  {achievement}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {/* Action Button */}
                        <Button
                          onClick={() => handleRequestMentorship(mentor.id)}
                          className="w-full bg-purple-600 hover:bg-purple-700"
                          size="sm"
                        >
                          <MessageCircle className="h-4 w-4 mr-2" />
                          Request Mentorship
                        </Button>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-16"
              >
                <UserCheck className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No mentors found</h3>
                <p className="text-gray-600 mb-6">
                  Try adjusting your search terms or filters to find more mentors.
                </p>
                <Button onClick={clearFilters} variant="outline">
                  Clear all filters
                </Button>
              </motion.div>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              {/* Popular Expertise Areas */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Popular Areas</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {mentorshipStats.slice(0, 6).map((stat, index) => (
                    <div key={stat.area} className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <div className={`w-3 h-3 rounded-full ${
                          index === 0 ? 'bg-purple-500' :
                          index === 1 ? 'bg-blue-500' :
                          index === 2 ? 'bg-green-500' :
                          index === 3 ? 'bg-orange-500' : 'bg-gray-400'
                        }`} />
                        <span className="text-sm text-gray-700 truncate">
                          {stat.area}
                        </span>
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {stat.count}
                      </Badge>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* How It Works */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">How It Works</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-purple-600 text-xs font-bold">1</span>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-700">Browse Mentors</p>
                      <p className="text-xs text-gray-600">Find mentors by expertise area or company</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-purple-600 text-xs font-bold">2</span>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-700">Send Request</p>
                      <p className="text-xs text-gray-600">Write a personalized message explaining your goals</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-purple-600 text-xs font-bold">3</span>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-700">Start Learning</p>
                      <p className="text-xs text-gray-600">Connect and begin your mentorship journey</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>

      {/* Mentorship Request Dialog */}
      <Dialog open={requestDialogOpen} onOpenChange={setRequestDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Request Mentorship</DialogTitle>
            <DialogDescription>
              Send a mentorship request to {selectedMentorData?.name}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            {selectedMentorData && (
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex items-center space-x-3">
                  <Avatar className="h-10 w-10">
                    <AvatarImage src={selectedMentorData.profileImage} alt={selectedMentorData.name} />
                    <AvatarFallback>
                      {selectedMentorData.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-medium text-gray-900">{selectedMentorData.name}</div>
                    <div className="text-sm text-gray-600">{selectedMentorData.role} at {selectedMentorData.company}</div>
                  </div>
                </div>
                <div className="mt-3">
                  <div className="text-sm font-medium text-gray-700 mb-1">Expertise:</div>
                  <div className="flex flex-wrap gap-1">
                    {selectedMentorData.mentorshipAreas.map((area, idx) => (
                      <Badge key={idx} variant="outline" className="text-xs">
                        {area}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            )}
            <div>
              <label className="text-sm font-medium text-gray-700 mb-2 block">
                Why do you want this mentor? What are your goals?
              </label>
              <Textarea
                placeholder="Tell the mentor about your background, goals, and what you hope to learn from them..."
                value={requestMessage}
                onChange={(e) => setRequestMessage(e.target.value)}
                className="min-h-[100px]"
              />
            </div>
          </div>
          <div className="flex justify-end space-x-2 mt-6">
            <Button 
              variant="outline" 
              onClick={() => setRequestDialogOpen(false)}
            >
              Cancel
            </Button>
            <Button 
              onClick={handleRequestSubmit}
              disabled={!requestMessage.trim()}
              className="bg-purple-600 hover:bg-purple-700"
            >
              Send Request
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
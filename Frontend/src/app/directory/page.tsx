"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { AlumniCard } from "@/components/AlumniCard";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { 
  Search, 
  Filter, 
  Grid3X3, 
  List,
  Users,
  MapPin,
  Building2
} from "lucide-react";
import alumniData from "@/data/alumni.json";

export default function DirectoryPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedBatch, setSelectedBatch] = useState("all");
  const [selectedDepartment, setSelectedDepartment] = useState("all");
  const [selectedCompany, setSelectedCompany] = useState("all");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [connectDialogOpen, setConnectDialogOpen] = useState(false);
  const [selectedAlumni, setSelectedAlumni] = useState<string | null>(null);

  // Get unique values for filters
  const batches = [...new Set(alumniData.map(alumni => alumni.batch))].sort();
  const departments = [...new Set(alumniData.map(alumni => alumni.department))].sort();
  const companies = [...new Set(alumniData.map(alumni => alumni.company))].sort();

  // Filter alumni based on search and filters
  const filteredAlumni = useMemo(() => {
    return alumniData.filter(alumni => {
      const matchesSearch = 
        alumni.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        alumni.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
        alumni.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
        alumni.department.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesBatch = selectedBatch === "all" || alumni.batch === selectedBatch;
      const matchesDepartment = selectedDepartment === "all" || alumni.department === selectedDepartment;
      const matchesCompany = selectedCompany === "all" || alumni.company === selectedCompany;

      return matchesSearch && matchesBatch && matchesDepartment && matchesCompany;
    });
  }, [searchTerm, selectedBatch, selectedDepartment, selectedCompany]);

  const handleConnect = (alumniId: string) => {
    setSelectedAlumni(alumniId);
    setConnectDialogOpen(true);
  };

  const handleConnectConfirm = () => {
    // Simulate connection request
    setTimeout(() => {
      setConnectDialogOpen(false);
      setSelectedAlumni(null);
    }, 1000);
  };

  const clearFilters = () => {
    setSearchTerm("");
    setSelectedBatch("all");
    setSelectedDepartment("all");
    setSelectedCompany("all");
  };

  const selectedAlumniData = selectedAlumni 
    ? alumniData.find(a => a.id === selectedAlumni) 
    : null;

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
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <Users className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Alumni Directory</h1>
                <p className="text-gray-600">Connect with {alumniData.length} alumni worldwide</p>
              </div>
            </div>

            {/* Search and Filters */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-end">
              {/* Search */}
              <div className="lg:col-span-4">
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search alumni, company, or role..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 h-12"
                  />
                </div>
              </div>

              {/* Filters */}
              <div className="lg:col-span-2">
                <Select value={selectedBatch} onValueChange={setSelectedBatch}>
                  <SelectTrigger className="h-12">
                    <SelectValue placeholder="All Batches" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Batches</SelectItem>
                    {batches.map(batch => (
                      <SelectItem key={batch} value={batch}>Batch {batch}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="lg:col-span-2">
                <Select value={selectedDepartment} onValueChange={setSelectedDepartment}>
                  <SelectTrigger className="h-12">
                    <SelectValue placeholder="All Departments" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Departments</SelectItem>
                    {departments.map(dept => (
                      <SelectItem key={dept} value={dept}>{dept}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="lg:col-span-2">
                <Select value={selectedCompany} onValueChange={setSelectedCompany}>
                  <SelectTrigger className="h-12">
                    <SelectValue placeholder="All Companies" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Companies</SelectItem>
                    {companies.map(company => (
                      <SelectItem key={company} value={company}>{company}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Actions */}
              <div className="lg:col-span-2 flex space-x-2">
                <Button
                  variant="outline"
                  onClick={clearFilters}
                  className="h-12 px-4"
                >
                  <Filter className="h-4 w-4 mr-2" />
                  Clear
                </Button>
                
                <div className="flex border border-gray-200 rounded-lg overflow-hidden">
                  <Button
                    variant={viewMode === "grid" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setViewMode("grid")}
                    className="rounded-none border-0 h-12 px-3"
                  >
                    <Grid3X3 className="h-4 w-4" />
                  </Button>
                  <Button
                    variant={viewMode === "list" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setViewMode("list")}
                    className="rounded-none border-0 h-12 px-3"
                  >
                    <List className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Results Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Results Summary */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-6 text-sm text-gray-600">
            <span className="font-medium">
              {filteredAlumni.length} of {alumniData.length} alumni
            </span>
            <div className="flex items-center space-x-1">
              <MapPin className="h-4 w-4" />
              <span>{new Set(filteredAlumni.map(a => a.location.split(', ')[1] || a.location)).size} locations</span>
            </div>
            <div className="flex items-center space-x-1">
              <Building2 className="h-4 w-4" />
              <span>{new Set(filteredAlumni.map(a => a.company)).size} companies</span>
            </div>
          </div>
        </div>

        {/* Alumni Grid/List */}
        {filteredAlumni.length > 0 ? (
          <motion.div
            layout
            className={viewMode === "grid" 
              ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
              : "space-y-4"
            }
          >
            {filteredAlumni.map((alumni, index) => (
              <motion.div
                key={alumni.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                layout
              >
                <AlumniCard 
                  alumni={alumni} 
                  onConnect={handleConnect}
                />
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <Users className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No alumni found</h3>
            <p className="text-gray-600 mb-6">
              Try adjusting your search terms or filters to find more results.
            </p>
            <Button onClick={clearFilters} variant="outline">
              Clear all filters
            </Button>
          </motion.div>
        )}
      </div>

      {/* Connect Dialog */}
      <Dialog open={connectDialogOpen} onOpenChange={setConnectDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Connect with {selectedAlumniData?.name}</DialogTitle>
            <DialogDescription>
              Send a connection request to {selectedAlumniData?.name} at {selectedAlumniData?.company}.
              They will be notified and can choose to accept your request.
            </DialogDescription>
          </DialogHeader>
          <div className="flex justify-end space-x-2 mt-6">
            <Button 
              variant="outline" 
              onClick={() => setConnectDialogOpen(false)}
            >
              Cancel
            </Button>
            <Button onClick={handleConnectConfirm}>
              Send Request
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
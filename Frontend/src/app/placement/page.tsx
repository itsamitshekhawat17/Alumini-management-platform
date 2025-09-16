"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  Search, 
  Building2, 
  Users, 
  MapPin,
  ExternalLink,
  TrendingUp,
  Globe,
  Filter
} from "lucide-react";
import Link from "next/link";
import companiesData from "@/data/companies.json";
import alumniData from "@/data/alumni.json";

export default function PlacementPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedIndustry, setSelectedIndustry] = useState("all");
  const [sortBy, setSortBy] = useState("alumni_count");

  // Get unique industries
  const industries = [...new Set(companiesData.map(company => company.industry))].sort();

  // Create enriched company data with alumni count
  const enrichedCompanies = useMemo(() => {
    return companiesData.map(company => {
      const companyAlumni = alumniData.filter(alumni => alumni.company === company.name);
      return {
        ...company,
        actualAlumniCount: companyAlumni.length,
        alumni: companyAlumni
      };
    });
  }, []);

  // Filter and sort companies
  const filteredAndSortedCompanies = useMemo(() => {
    const filtered = enrichedCompanies.filter(company => {
      const matchesSearch = 
        company.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        company.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        company.industry.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesIndustry = selectedIndustry === "all" || company.industry === selectedIndustry;

      return matchesSearch && matchesIndustry && company.actualAlumniCount > 0;
    });

    // Sort companies
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "alumni_count":
          return b.actualAlumniCount - a.actualAlumniCount;
        case "name":
          return a.name.localeCompare(b.name);
        case "industry":
          return a.industry.localeCompare(b.industry);
        default:
          return 0;
      }
    });

    return filtered;
  }, [enrichedCompanies, searchTerm, selectedIndustry, sortBy]);

  const clearFilters = () => {
    setSearchTerm("");
    setSelectedIndustry("all");
    setSortBy("alumni_count");
  };

  // Calculate statistics
  const totalPlacements = enrichedCompanies.reduce((sum, company) => sum + company.actualAlumniCount, 0);
  const topIndustries = industries.map(industry => ({
    name: industry,
    count: enrichedCompanies
      .filter(c => c.industry === industry)
      .reduce((sum, c) => sum + c.actualAlumniCount, 0)
  }))
  .sort((a, b) => b.count - a.count)
  .slice(0, 5);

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
              <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                <Building2 className="h-6 w-6 text-orange-600" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Placement Explorer</h1>
                <p className="text-gray-600">Discover where our alumni work and find career opportunities</p>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
              <div className="bg-blue-50 rounded-lg p-4">
                <div className="flex items-center space-x-3">
                  <Building2 className="h-8 w-8 text-blue-600" />
                  <div>
                    <div className="text-2xl font-bold text-blue-900">{companiesData.length}</div>
                    <div className="text-sm text-blue-700">Partner Companies</div>
                  </div>
                </div>
              </div>
              <div className="bg-green-50 rounded-lg p-4">
                <div className="flex items-center space-x-3">
                  <Users className="h-8 w-8 text-green-600" />
                  <div>
                    <div className="text-2xl font-bold text-green-900">{totalPlacements}</div>
                    <div className="text-sm text-green-700">Total Placements</div>
                  </div>
                </div>
              </div>
              <div className="bg-purple-50 rounded-lg p-4">
                <div className="flex items-center space-x-3">
                  <Globe className="h-8 w-8 text-purple-600" />
                  <div>
                    <div className="text-2xl font-bold text-purple-900">{industries.length}</div>
                    <div className="text-sm text-purple-700">Industries</div>
                  </div>
                </div>
              </div>
              <div className="bg-orange-50 rounded-lg p-4">
                <div className="flex items-center space-x-3">
                  <TrendingUp className="h-8 w-8 text-orange-600" />
                  <div>
                    <div className="text-2xl font-bold text-orange-900">
                      {Math.round((totalPlacements / alumniData.length) * 100)}%
                    </div>
                    <div className="text-sm text-orange-700">Placement Rate</div>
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
                    placeholder="Search companies or industries..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 h-12"
                  />
                </div>
              </div>

              {/* Industry Filter */}
              <div className="lg:col-span-3">
                <Select value={selectedIndustry} onValueChange={setSelectedIndustry}>
                  <SelectTrigger className="h-12">
                    <SelectValue placeholder="All Industries" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Industries</SelectItem>
                    {industries.map(industry => (
                      <SelectItem key={industry} value={industry}>{industry}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Sort By */}
              <div className="lg:col-span-2">
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="h-12">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="alumni_count">Alumni Count</SelectItem>
                    <SelectItem value="name">Company Name</SelectItem>
                    <SelectItem value="industry">Industry</SelectItem>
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
                  {filteredAndSortedCompanies.length} companies found
                </span>
                {selectedIndustry !== "all" && (
                  <Badge variant="secondary" className="bg-blue-100 text-blue-700">
                    {selectedIndustry}
                  </Badge>
                )}
              </div>
            </div>

            {/* Company Cards */}
            {filteredAndSortedCompanies.length > 0 ? (
              <div className="space-y-6">
                {filteredAndSortedCompanies.map((company, index) => (
                  <motion.div
                    key={company.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                  >
                    <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
                      <CardHeader className="pb-4">
                        <div className="flex items-start justify-between">
                          <div className="flex items-center space-x-4">
                            <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center">
                              <Building2 className="h-8 w-8 text-gray-400" />
                            </div>
                            <div>
                              <CardTitle className="text-xl font-bold text-gray-900 mb-1">
                                {company.name}
                              </CardTitle>
                              <CardDescription className="text-sm text-gray-600 mb-2">
                                {company.industry}
                              </CardDescription>
                              <div className="flex items-center text-sm text-gray-500">
                                <MapPin className="h-4 w-4 mr-1" />
                                {company.headquarters}
                              </div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-2xl font-bold text-blue-600">
                              {company.actualAlumniCount}
                            </div>
                            <div className="text-sm text-gray-500">Alumni</div>
                          </div>
                        </div>
                      </CardHeader>
                      
                      <CardContent className="pt-0">
                        <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                          {company.description}
                        </p>
                        
                        {/* Recent Placements */}
                        {company.recentPlacements.length > 0 && (
                          <div className="mb-4">
                            <h4 className="text-sm font-medium text-gray-700 mb-2">Recent Alumni:</h4>
                            <div className="flex flex-wrap gap-2">
                              {company.recentPlacements.slice(0, 3).map((placement, idx) => (
                                <Badge key={idx} variant="outline" className="text-xs">
                                  {placement}
                                </Badge>
                              ))}
                              {company.recentPlacements.length > 3 && (
                                <Badge variant="outline" className="text-xs">
                                  +{company.recentPlacements.length - 3} more
                                </Badge>
                              )}
                            </div>
                          </div>
                        )}

                        {/* Actions */}
                        <div className="flex space-x-2">
                          <Link href={`/directory?company=${encodeURIComponent(company.name)}`}>
                            <Button variant="default" size="sm" className="bg-blue-600 hover:bg-blue-700">
                              <Users className="h-4 w-4 mr-2" />
                              View Alumni ({company.actualAlumniCount})
                            </Button>
                          </Link>
                          <Button variant="outline" size="sm" asChild>
                            <a href={company.website} target="_blank" rel="noopener noreferrer">
                              <ExternalLink className="h-4 w-4 mr-2" />
                              Company Website
                            </a>
                          </Button>
                        </div>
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
                <Building2 className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No companies found</h3>
                <p className="text-gray-600 mb-6">
                  Try adjusting your search terms or filters to find more companies.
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
              {/* Top Industries */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Top Industries</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {topIndustries.map((industry, index) => (
                    <div key={industry.name} className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <div className={`w-3 h-3 rounded-full ${
                          index === 0 ? 'bg-blue-500' :
                          index === 1 ? 'bg-green-500' :
                          index === 2 ? 'bg-purple-500' :
                          index === 3 ? 'bg-orange-500' : 'bg-gray-400'
                        }`} />
                        <span className="text-sm text-gray-700 truncate">
                          {industry.name}
                        </span>
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {industry.count}
                      </Badge>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Career Resources</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Link href="/mentorship">
                    <Button variant="outline" className="w-full justify-start" size="sm">
                      <Users className="h-4 w-4 mr-2" />
                      Find Mentors
                    </Button>
                  </Link>
                  <Link href="/events?type=Career%20Fair">
                    <Button variant="outline" className="w-full justify-start" size="sm">
                      <Building2 className="h-4 w-4 mr-2" />
                      Career Events
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
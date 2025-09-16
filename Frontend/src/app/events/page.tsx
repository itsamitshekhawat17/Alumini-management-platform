"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { EventCard } from "@/components/EventCard";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { 
  Search, 
  Calendar, 
  Filter,
  CalendarDays,
  Users,
  MapPin
} from "lucide-react";
import eventsData from "@/data/events.json";

export default function EventsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedType, setSelectedType] = useState("all");
  const [selectedTimeFilter, setSelectedTimeFilter] = useState("all");
  const [rsvpDialogOpen, setRsvpDialogOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<string | null>(null);

  // Get unique event types
  const eventTypes = [...new Set(eventsData.map(event => event.type))].sort();

  // Filter events based on search and filters
  const filteredEvents = useMemo(() => {
    return eventsData.filter(event => {
      const matchesSearch = 
        event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        event.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        event.venue.toLowerCase().includes(searchTerm.toLowerCase()) ||
        event.organizer.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesType = selectedType === "all" || event.type === selectedType;
      
      const matchesTime = selectedTimeFilter === "all" || 
        (selectedTimeFilter === "upcoming" && event.isUpcoming) ||
        (selectedTimeFilter === "past" && !event.isUpcoming);

      return matchesSearch && matchesType && matchesTime;
    });
  }, [searchTerm, selectedType, selectedTimeFilter]);

  // Separate upcoming and past events
  const upcomingEvents = filteredEvents.filter(event => event.isUpcoming);
  const pastEvents = filteredEvents.filter(event => !event.isUpcoming);

  const handleRSVP = (eventId: string) => {
    setSelectedEvent(eventId);
    setRsvpDialogOpen(true);
  };

  const handleRSVPConfirm = () => {
    // Simulate RSVP confirmation
    setTimeout(() => {
      setRsvpDialogOpen(false);
      setSelectedEvent(null);
    }, 1000);
  };

  const clearFilters = () => {
    setSearchTerm("");
    setSelectedType("all");
    setSelectedTimeFilter("all");
  };

  const selectedEventData = selectedEvent 
    ? eventsData.find(e => e.id === selectedEvent) 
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
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <Calendar className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Alumni Events</h1>
                <p className="text-gray-600">Discover and join upcoming alumni gatherings</p>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              <div className="bg-blue-50 rounded-lg p-4">
                <div className="flex items-center space-x-3">
                  <CalendarDays className="h-8 w-8 text-blue-600" />
                  <div>
                    <div className="text-2xl font-bold text-blue-900">{upcomingEvents.length}</div>
                    <div className="text-sm text-blue-700">Upcoming Events</div>
                  </div>
                </div>
              </div>
              <div className="bg-green-50 rounded-lg p-4">
                <div className="flex items-center space-x-3">
                  <Users className="h-8 w-8 text-green-600" />
                  <div>
                    <div className="text-2xl font-bold text-green-900">
                      {eventsData.reduce((sum, event) => sum + event.attendees, 0)}
                    </div>
                    <div className="text-sm text-green-700">Total RSVPs</div>
                  </div>
                </div>
              </div>
              <div className="bg-purple-50 rounded-lg p-4">
                <div className="flex items-center space-x-3">
                  <MapPin className="h-8 w-8 text-purple-600" />
                  <div>
                    <div className="text-2xl font-bold text-purple-900">
                      {new Set(eventsData.map(e => e.venue.split(' - ')[0])).size}
                    </div>
                    <div className="text-sm text-purple-700">Unique Venues</div>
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
                    placeholder="Search events, venues, or organizers..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 h-12"
                  />
                </div>
              </div>

              {/* Type Filter */}
              <div className="lg:col-span-3">
                <Select value={selectedType} onValueChange={setSelectedType}>
                  <SelectTrigger className="h-12">
                    <SelectValue placeholder="All Event Types" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Event Types</SelectItem>
                    {eventTypes.map(type => (
                      <SelectItem key={type} value={type}>{type}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Time Filter */}
              <div className="lg:col-span-2">
                <Select value={selectedTimeFilter} onValueChange={setSelectedTimeFilter}>
                  <SelectTrigger className="h-12">
                    <SelectValue placeholder="All Events" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Events</SelectItem>
                    <SelectItem value="upcoming">Upcoming Only</SelectItem>
                    <SelectItem value="past">Past Events</SelectItem>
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
                  Clear Filters
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Events Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Results Summary */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-4">
            <span className="font-medium text-gray-900">
              {filteredEvents.length} events found
            </span>
            <div className="flex space-x-2">
              {selectedType !== "all" && (
                <Badge variant="secondary" className="bg-blue-100 text-blue-700">
                  {selectedType}
                </Badge>
              )}
              {selectedTimeFilter !== "all" && (
                <Badge variant="secondary" className="bg-green-100 text-green-700">
                  {selectedTimeFilter === "upcoming" ? "Upcoming" : "Past Events"}
                </Badge>
              )}
            </div>
          </div>
        </div>

        {/* Upcoming Events */}
        {(selectedTimeFilter === "all" || selectedTimeFilter === "upcoming") && upcomingEvents.length > 0 && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12"
          >
            <div className="flex items-center space-x-3 mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Upcoming Events</h2>
              <Badge className="bg-blue-600">
                {upcomingEvents.length} events
              </Badge>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {upcomingEvents.map((event, index) => (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                >
                  <EventCard event={event} onRSVP={handleRSVP} />
                </motion.div>
              ))}
            </div>
          </motion.section>
        )}

        {/* Past Events */}
        {(selectedTimeFilter === "all" || selectedTimeFilter === "past") && pastEvents.length > 0 && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12"
          >
            <div className="flex items-center space-x-3 mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Past Events</h2>
              <Badge variant="secondary" className="bg-gray-200 text-gray-700">
                {pastEvents.length} events
              </Badge>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {pastEvents.map((event, index) => (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                >
                  <EventCard event={event} onRSVP={handleRSVP} />
                </motion.div>
              ))}
            </div>
          </motion.section>
        )}

        {/* No Results */}
        {filteredEvents.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <Calendar className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No events found</h3>
            <p className="text-gray-600 mb-6">
              Try adjusting your search terms or filters to find more events.
            </p>
            <Button onClick={clearFilters} variant="outline">
              Clear all filters
            </Button>
          </motion.div>
        )}
      </div>

      {/* RSVP Dialog */}
      <Dialog open={rsvpDialogOpen} onOpenChange={setRsvpDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>RSVP for {selectedEventData?.title}</DialogTitle>
            <DialogDescription>
              Confirm your attendance for this event. You&apos;ll receive a confirmation email with event details.
            </DialogDescription>
          </DialogHeader>
          {selectedEventData && (
            <div className="py-4">
              <div className="bg-gray-50 rounded-lg p-4 space-y-2">
                <div><strong>Date:</strong> {new Date(selectedEventData.date).toLocaleDateString()}</div>
                <div><strong>Time:</strong> {selectedEventData.time}</div>
                <div><strong>Venue:</strong> {selectedEventData.venue}</div>
                <div><strong>Current Attendees:</strong> {selectedEventData.attendees} / {selectedEventData.maxAttendees}</div>
              </div>
            </div>
          )}
          <div className="flex justify-end space-x-2">
            <Button 
              variant="outline" 
              onClick={() => setRsvpDialogOpen(false)}
            >
              Cancel
            </Button>
            <Button onClick={handleRSVPConfirm} className="bg-green-600 hover:bg-green-700">
              Confirm RSVP
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Calendar, 
  MapPin, 
  Users, 
  Clock,
  ExternalLink
} from "lucide-react";
import Link from "next/link";

interface Event {
  id: string;
  title: string;
  date: string;
  time: string;
  venue: string;
  description: string;
  type: string;
  attendees: number;
  maxAttendees: number;
  organizer: string;
  isUpcoming: boolean;
  image: string;
}

interface EventCardProps {
  event: Event;
  onRSVP?: (eventId: string) => void;
}

export function EventCard({ event, onRSVP }: EventCardProps) {
  const handleRSVP = () => {
    onRSVP?.(event.id);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getAttendancePercentage = () => {
    return (event.attendees / event.maxAttendees) * 100;
  };

  const getTypeColor = (type: string) => {
    const colors: Record<string, string> = {
      "Networking": "bg-blue-100 text-blue-700",
      "Tech Talk": "bg-purple-100 text-purple-700",
      "Career Fair": "bg-green-100 text-green-700",
      "Celebration": "bg-orange-100 text-orange-700",
      "Workshop": "bg-indigo-100 text-indigo-700",
      "Program Launch": "bg-pink-100 text-pink-700",
    };
    return colors[type] || "bg-gray-100 text-gray-700";
  };

  return (
    <motion.div
      whileHover={{ y: -3, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      <Card className="overflow-hidden bg-white hover:shadow-lg transition-shadow duration-300 border-0 shadow-md">
        {/* Event Image/Header */}
        <div className="h-32 bg-gradient-to-br from-blue-500 via-blue-600 to-blue-700 relative overflow-hidden">
          <div className="absolute inset-0 bg-black/20"></div>
          <div className="absolute top-4 left-4">
            <Badge className={`${getTypeColor(event.type)} border-0`}>
              {event.type}
            </Badge>
          </div>
          {!event.isUpcoming && (
            <div className="absolute top-4 right-4">
              <Badge variant="secondary" className="bg-gray-100 text-gray-600">
                Past Event
              </Badge>
            </div>
          )}
          <motion.div 
            className="absolute inset-0 bg-gradient-to-r from-transparent to-blue-400/30"
            initial={{ x: "-100%" }}
            whileHover={{ x: "100%" }}
            transition={{ duration: 0.8 }}
          />
        </div>

        <CardContent className="p-6">
          {/* Event Title */}
          <div className="mb-4">
            <h3 className="font-semibold text-lg text-gray-900 mb-2 line-clamp-2">
              {event.title}
            </h3>
            <p className="text-sm text-gray-600 line-clamp-3">
              {event.description}
            </p>
          </div>

          {/* Event Details */}
          <div className="space-y-3 mb-4">
            <div className="flex items-center text-sm text-gray-600">
              <Calendar className="h-4 w-4 mr-3 flex-shrink-0 text-blue-500" />
              <span className="font-medium">{formatDate(event.date)}</span>
            </div>
            <div className="flex items-center text-sm text-gray-600">
              <Clock className="h-4 w-4 mr-3 flex-shrink-0 text-blue-500" />
              <span>{event.time}</span>
            </div>
            <div className="flex items-center text-sm text-gray-600">
              <MapPin className="h-4 w-4 mr-3 flex-shrink-0 text-blue-500" />
              <span>{event.venue}</span>
            </div>
          </div>

          {/* Attendance Info */}
          <div className="mb-4">
            <div className="flex items-center justify-between text-sm mb-2">
              <div className="flex items-center text-gray-600">
                <Users className="h-4 w-4 mr-2" />
                <span>
                  {event.attendees} / {event.maxAttendees} attending
                </span>
              </div>
              <span className="text-xs text-gray-500">
                {Math.round(getAttendancePercentage())}% full
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <motion.div
                className="bg-blue-500 h-2 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${getAttendancePercentage()}%` }}
                transition={{ duration: 1, delay: 0.2 }}
              />
            </div>
          </div>

          {/* Organizer */}
          <div className="mb-4">
            <p className="text-xs text-gray-500">
              Organized by <span className="font-medium text-gray-700">{event.organizer}</span>
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-2">
            {event.isUpcoming ? (
              <Button
                onClick={handleRSVP}
                className="flex-1 bg-blue-600 hover:bg-blue-700"
                size="sm"
              >
                RSVP Now
              </Button>
            ) : (
              <Button
                variant="outline"
                className="flex-1"
                size="sm"
                disabled
              >
                Event Ended
              </Button>
            )}
            <Button
              variant="outline"
              size="sm"
              asChild
              className="px-3"
            >
              <Link href={`/events/${event.id}`}>
                <ExternalLink className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
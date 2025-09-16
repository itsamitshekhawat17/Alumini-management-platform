"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  MapPin, 
  Building2, 
  Linkedin, 
  MessageCircle,
  ExternalLink
} from "lucide-react";
import Link from "next/link";

interface Alumni {
  id: string;
  name: string;
  batch: string;
  department: string;
  company: string;
  role: string;
  linkedinUrl: string;
  location: string;
  profileImage: string;
  isActive: boolean;
  isMentor: boolean;
}

interface AlumniCardProps {
  alumni: Alumni;
  onConnect?: (alumniId: string) => void;
}

export function AlumniCard({ alumni, onConnect }: AlumniCardProps) {
  const handleConnect = () => {
    onConnect?.(alumni.id);
  };

  return (
    <motion.div
      whileHover={{ y: -5, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      <Card className="overflow-hidden bg-white hover:shadow-xl transition-shadow duration-300 border-0 shadow-md">
        <CardContent className="p-0">
          {/* Header with background gradient */}
          <div className="h-20 bg-gradient-to-r from-blue-500 to-blue-600 relative">
            <div className="absolute -bottom-8 left-6">
              <Avatar className="h-16 w-16 border-4 border-white shadow-lg">
                <AvatarImage src={alumni.profileImage} alt={alumni.name} />
                <AvatarFallback className="bg-blue-100 text-blue-600 font-semibold">
                  {alumni.name.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
            </div>
            {alumni.isActive && (
              <div className="absolute top-4 right-4">
                <div className="w-3 h-3 bg-green-400 rounded-full border-2 border-white shadow-sm"></div>
              </div>
            )}
          </div>

          {/* Content */}
          <div className="pt-12 pb-6 px-6">
            <div className="flex justify-between items-start mb-3">
              <div>
                <Link href={`/directory/${alumni.id}`}>
                  <h3 className="font-semibold text-lg text-gray-900 hover:text-blue-600 transition-colors cursor-pointer">
                    {alumni.name}
                  </h3>
                </Link>
                <p className="text-sm text-gray-600 font-medium">{alumni.role}</p>
              </div>
              {alumni.isMentor && (
                <Badge variant="secondary" className="bg-green-100 text-green-700 hover:bg-green-200">
                  Mentor
                </Badge>
              )}
            </div>

            {/* Company & Location */}
            <div className="space-y-2 mb-4">
              <div className="flex items-center text-sm text-gray-600">
                <Building2 className="h-4 w-4 mr-2 flex-shrink-0" />
                <span className="font-medium">{alumni.company}</span>
              </div>
              <div className="flex items-center text-sm text-gray-600">
                <MapPin className="h-4 w-4 mr-2 flex-shrink-0" />
                <span>{alumni.location}</span>
              </div>
            </div>

            {/* Batch & Department */}
            <div className="flex gap-2 mb-4">
              <Badge variant="outline" className="text-xs">
                {alumni.department}
              </Badge>
              <Badge variant="outline" className="text-xs">
                Batch {alumni.batch}
              </Badge>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2">
              <Button
                variant="default"
                size="sm"
                onClick={handleConnect}
                className="flex-1 bg-blue-600 hover:bg-blue-700"
              >
                <MessageCircle className="h-4 w-4 mr-2" />
                Connect
              </Button>
              <Button
                variant="outline"
                size="sm"
                asChild
                className="px-3"
              >
                <a 
                  href={alumni.linkedinUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
              </Button>
              <Button
                variant="outline"
                size="sm"
                asChild
                className="px-3"
              >
                <Link href={`/directory/${alumni.id}`}>
                  <ExternalLink className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
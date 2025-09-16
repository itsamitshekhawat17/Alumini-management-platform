"use client"

import { use } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle                       <div>
                        <div>
                          <h3 className="font-semibold text-gray-900">{alumnus.role}</h3>
                          <p className="text-light-blue-600 font-medium">{alumnus.company}</p>
                        </div>
                        <span className="text-sm text-gray-500">Current</span>
                      </div>
                      <p className="text-gray-600 text-sm mb-3">
                        Leading initiatives in {alumnus.mentorshipAreas[0]} and driving innovation in the field.
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {alumnus.mentorshipAreas.slice(0, 4).map((area) => (
                          <Badge key={area} variant="outline" className="text-xs">
                            {area}
                          </Badge>
                        ))}ents/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { motion } from "framer-motion"
import { Mail, MessageCircle, Briefcase, GraduationCap, Calendar, MapPin, Star, Users, Award, ExternalLink, ArrowLeft } from "lucide-react"
import Link from "next/link"
import alumniData from "@/data/alumni.json"

export default function AlumniProfile({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params)
  const alumnus = alumniData.find(a => a.id === resolvedParams.id)

  if (!alumnus) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-cream-50 to-light-blue-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Alumni Not Found</h1>
          <Link href="/directory">
            <Button variant="outline">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Directory
            </Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-cream-50 to-light-blue-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <div className="mb-6">
          <Link href="/directory">
            <Button variant="outline">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Directory
            </Button>
          </Link>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Profile Header */}
          <Card className="mb-8 border-light-blue-200/20 bg-white/60 backdrop-blur-sm">
            <CardContent className="p-8">
              <div className="flex flex-col md:flex-row items-start space-y-6 md:space-y-0 md:space-x-8">
                <div className="w-32 h-32 bg-gradient-to-br from-light-blue-400 to-light-blue-600 rounded-full flex items-center justify-center text-white text-4xl font-bold">
                  {alumnus.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div className="flex-1">
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">{alumnus.name}</h1>
                  <div className="flex flex-wrap items-center gap-4 text-gray-600 mb-4">
                    <div className="flex items-center">
                      <Briefcase className="w-5 h-5 mr-2" />
                      {alumnus.role} at {alumnus.company}
                    </div>
                    <div className="flex items-center">
                      <GraduationCap className="w-5 h-5 mr-2" />
                      {alumnus.department}
                    </div>
                    <div className="flex items-center">
                      <Calendar className="w-5 h-5 mr-2" />
                      Batch {alumnus.batch}
                    </div>
                    <div className="flex items-center">
                      <MapPin className="w-5 h-5 mr-2" />
                      {alumnus.location}
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {alumnus.mentorshipAreas.map((area) => (
                      <Badge key={area} variant="secondary" className="bg-light-blue-100 text-light-blue-800">
                        {area}
                      </Badge>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-4">
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button className="bg-light-blue-600 hover:bg-light-blue-700">
                          <MessageCircle className="w-4 h-4 mr-2" />
                          Send Message
                        </Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Send Message to {alumnus.name}</DialogTitle>
                          <DialogDescription>
                            Reach out and connect with this alumnus
                          </DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4">
                          <div>
                            <Label htmlFor="subject">Subject</Label>
                            <Input id="subject" placeholder="Enter message subject" />
                          </div>
                          <div>
                            <Label htmlFor="message">Message</Label>
                            <Textarea id="message" placeholder="Type your message here..." className="min-h-[100px]" />
                          </div>
                        </div>
                        <DialogFooter>
                          <Button className="bg-light-blue-600 hover:bg-light-blue-700">Send Message</Button>
                        </DialogFooter>
                      </DialogContent>
                    </Dialog>
                    <Button variant="outline">
                      <Mail className="w-4 h-4 mr-2" />
                      Email
                    </Button>
                    <Button variant="outline">
                      <ExternalLink className="w-4 h-4 mr-2" />
                      LinkedIn
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* About */}
              <Card className="border-light-blue-200/20 bg-white/60 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center text-light-blue-700">
                    <Users className="w-5 h-5 mr-2" />
                    About
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700 leading-relaxed">
                    {alumnus.bio || `${alumnus.name} is a dedicated professional working as ${alumnus.role} at ${alumnus.company}. With expertise in ${alumnus.mentorshipAreas.slice(0, 3).join(', ')}, they have built a successful career since graduating from ${alumnus.department} in batch ${alumnus.batch}. Based in ${alumnus.location}, they continue to contribute to their field and support fellow alumni in their professional journeys.`}
                  </p>
                </CardContent>
              </Card>

              {/* Experience */}
              <Card className="border-light-blue-200/20 bg-white/60 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center text-light-blue-700">
                    <Briefcase className="w-5 h-5 mr-2" />
                    Professional Experience
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <div className="border-l-4 border-light-blue-200 pl-6">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <h3 className="font-semibold text-gray-900">{alumnus.jobTitle}</h3>
                          <p className="text-light-blue-600 font-medium">{alumnus.company}</p>
                        </div>
                        <span className="text-sm text-gray-500">Current</span>
                      </div>
                      <p className="text-gray-600 text-sm mb-3">
                        Leading initiatives in {alumnus.skills[0]} and driving innovation in the field.
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {alumnus.skills.slice(0, 4).map((skill) => (
                          <Badge key={skill} variant="outline" className="text-xs">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Education */}
              <Card className="border-light-blue-200/20 bg-white/60 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center text-light-blue-700">
                    <GraduationCap className="w-5 h-5 mr-2" />
                    Education
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="border-l-4 border-light-blue-200 pl-6">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="font-semibold text-gray-900">Bachelor's Degree</h3>
                        <p className="text-light-blue-600 font-medium">{alumnus.department}</p>
                        <p className="text-gray-600 text-sm">University College of Engineering</p>
                      </div>
                      <span className="text-sm text-gray-500">{alumnus.graduationYear}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Quick Stats */}
              <Card className="border-light-blue-200/20 bg-white/60 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-light-blue-700">Quick Stats</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Experience</span>
                    <span className="font-semibold">{new Date().getFullYear() - alumnus.graduationYear} years</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Department</span>
                    <span className="font-semibold">{alumnus.department}</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Connections</span>
                    <span className="font-semibold">{Math.floor(Math.random() * 500) + 100}</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Mentoring</span>
                    <span className="font-semibold text-green-600">Available</span>
                  </div>
                </CardContent>
              </Card>

              {/* Skills */}
              <Card className="border-light-blue-200/20 bg-white/60 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-light-blue-700">Skills & Expertise</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {alumnus.skills.map((skill, index) => (
                      <div key={skill}>
                        <div className="flex justify-between mb-1">
                          <span className="text-sm font-medium text-gray-700">{skill}</span>
                          <span className="text-sm text-gray-500">{90 - (index * 5)}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-light-blue-600 h-2 rounded-full" 
                            style={{ width: `${90 - (index * 5)}%` }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Achievements */}
              <Card className="border-light-blue-200/20 bg-white/60 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center text-light-blue-700">
                    <Award className="w-5 h-5 mr-2" />
                    Achievements
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-start space-x-3">
                      <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center">
                        <Star className="w-4 h-4 text-yellow-600" />
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-900">Excellence Award</h4>
                        <p className="text-sm text-gray-600">Outstanding performance in {alumnus.skills[0]}</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                        <Users className="w-4 h-4 text-green-600" />
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-900">Team Leadership</h4>
                        <p className="text-sm text-gray-600">Led multiple successful projects</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                        <GraduationCap className="w-4 h-4 text-blue-600" />
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-900">Alumni Mentor</h4>
                        <p className="text-sm text-gray-600">Active in mentoring junior alumni</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
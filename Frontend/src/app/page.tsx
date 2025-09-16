"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Users, 
  Calendar, 
  Building2, 
  Heart, 
  UserCheck, 
  ArrowRight,
  TrendingUp,
  Globe,
  Award,
  Sparkles
} from "lucide-react";
import Link from "next/link";

const quickNavItems = [
  {
    title: "Alumni Directory",
    description: "Connect with fellow alumni worldwide",
    icon: Users,
    href: "/directory",
    color: "from-blue-500 to-blue-600",
    stats: "1,200+ Alumni"
  },
  {
    title: "Mentorship",
    description: "Find mentors and guide others",
    icon: UserCheck,
    href: "/mentorship",
    color: "from-purple-500 to-purple-600",
    stats: "89 Active Mentors"
  },
  {
    title: "Events",
    description: "Join upcoming alumni gatherings",
    icon: Calendar,
    href: "/events",
    color: "from-green-500 to-green-600",
    stats: "12 Events This Month"
  },
  {
    title: "Placements",
    description: "Explore career opportunities",
    icon: Building2,
    href: "/placement",
    color: "from-orange-500 to-orange-600",
    stats: "50+ Companies"
  }
];

const stats = [
  { label: "Total Alumni", value: "1,247", icon: Users },
  { label: "Active Mentors", value: "89", icon: UserCheck },
  { label: "Events This Year", value: "24", icon: Calendar },
  { label: "Total Donations", value: "$2.8M", icon: Heart },
];

export default function Home() {
  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-purple-50 py-20 lg:py-32">
        <div className="absolute inset-0 bg-grid-slate-100 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))] -z-10" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="mb-8"
            >
              <div className="inline-flex items-center bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
                <Sparkles className="h-4 w-4 mr-2" />
                Welcome to the future of alumni networking
              </div>
              
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 leading-tight">
                Alumni Management
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-600">
                  {" "}Platform
                </span>
              </h1>
              
              <p className="text-xl md:text-2xl text-gray-600 mb-8 leading-relaxed">
                Connect, grow, and thrive with a global network of alumni. 
                Build meaningful relationships that last a lifetime.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
            >
              <Button 
                size="lg" 
                className="bg-blue-600 hover:bg-blue-700 text-lg px-8 py-4 h-auto"
              >
                Get Started Today
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                className="text-lg px-8 py-4 h-auto border-2"
              >
                Learn More
              </Button>
            </motion.div>

            {/* Stats Row */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-8"
            >
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <div key={stat.label} className="text-center">
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      className="inline-flex items-center justify-center w-12 h-12 bg-blue-100 rounded-lg mb-3"
                    >
                      <Icon className="h-6 w-6 text-blue-600" />
                    </motion.div>
                    <div className="text-2xl md:text-3xl font-bold text-gray-900 mb-1">
                      {stat.value}
                    </div>
                    <div className="text-sm text-gray-600">{stat.label}</div>
                  </div>
                );
              })}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Quick Navigation Cards */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Explore Our Platform
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover opportunities, connect with peers, and accelerate your career through our comprehensive alumni ecosystem.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {quickNavItems.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -10 }}
                >
                  <Link href={item.href}>
                    <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group cursor-pointer h-full">
                      <div className={`h-2 bg-gradient-to-r ${item.color}`} />
                      <CardHeader className="pb-4">
                        <div className={`w-12 h-12 bg-gradient-to-r ${item.color} rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                          <Icon className="h-6 w-6 text-white" />
                        </div>
                        <CardTitle className="text-xl font-semibold mb-2 group-hover:text-blue-600 transition-colors">
                          {item.title}
                        </CardTitle>
                        <CardDescription className="text-gray-600">
                          {item.description}
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium text-gray-500">
                            {item.stats}
                          </span>
                          <ArrowRight className="h-4 w-4 text-gray-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" />
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Why Alumni Connection Matters
              </h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Alumni networks are powerful catalysts for personal and professional growth. 
                Our platform bridges the gap between graduates, creating opportunities for 
                mentorship, collaboration, and lifelong learning.
              </p>
              
              <div className="space-y-6">
                {[
                  {
                    icon: TrendingUp,
                    title: "Career Growth",
                    description: "Access exclusive job opportunities and career guidance from industry leaders."
                  },
                  {
                    icon: Globe,
                    title: "Global Network",
                    description: "Connect with alumni worldwide and expand your professional horizons."
                  },
                  {
                    icon: Award,
                    title: "Knowledge Sharing",
                    description: "Learn from diverse experiences and share your own expertise with others."
                  }
                ].map((benefit) => {
                  const BenefitIcon = benefit.icon;
                  return (
                    <div key={benefit.title} className="flex items-start space-x-4">
                      <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <BenefitIcon className="h-5 w-5 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 mb-1">
                          {benefit.title}
                        </h3>
                        <p className="text-gray-600">
                          {benefit.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="relative bg-white rounded-2xl p-8 shadow-2xl">
                <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full opacity-20" />
                <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-gradient-to-br from-green-400 to-blue-500 rounded-full opacity-20" />
                
                <div className="relative z-10">
                  <h3 className="text-2xl font-bold text-gray-900 mb-6">Join Our Community</h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <span className="font-medium">Alumni Registered</span>
                      <span className="text-2xl font-bold text-blue-600">1,247</span>
                    </div>
                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <span className="font-medium">Active Connections</span>
                      <span className="text-2xl font-bold text-green-600">8,934</span>
                    </div>
                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <span className="font-medium">Success Stories</span>
                      <span className="text-2xl font-bold text-purple-600">456</span>
                    </div>
                  </div>
                  
                  <Link href="/directory">
                    <Button className="w-full mt-6 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                      Explore Alumni Network
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
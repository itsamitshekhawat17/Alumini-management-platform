"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Check, 
  Heart, 
  Mail,
  Download,
  Share2,
  Users,
  ArrowRight
} from "lucide-react";
import Link from "next/link";

export default function DonationSuccessPage() {
  return (
    <div className="min-h-screen bg-gray-50/50 flex items-center justify-center px-4">
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, type: "spring", stiffness: 100 }}
          className="text-center"
        >
          {/* Success Icon */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6"
          >
            <Check className="h-10 w-10 text-green-600" />
          </motion.div>

          {/* Thank You Message */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mb-8"
          >
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Thank You for Your Generosity!
            </h1>
            <p className="text-xl text-gray-600 mb-2">
              Your donation has been successfully processed.
            </p>
            <p className="text-gray-600">
              Transaction ID: <span className="font-mono text-sm bg-gray-100 px-2 py-1 rounded">TXN-2024-{Math.random().toString(36).substr(2, 9).toUpperCase()}</span>
            </p>
          </motion.div>

          {/* Donation Details Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mb-8"
          >
            <Card className="bg-white shadow-lg border-0">
              <CardHeader className="bg-gradient-to-r from-red-50 to-pink-50 border-b">
                <div className="flex items-center justify-center space-x-2">
                  <Heart className="h-6 w-6 text-red-600" />
                  <CardTitle className="text-xl">Donation Summary</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="space-y-4">
                  <div className="flex justify-between items-center py-2 border-b border-gray-100">
                    <span className="text-gray-600">Amount Donated:</span>
                    <span className="text-2xl font-bold text-green-600">$500.00</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-gray-100">
                    <span className="text-gray-600">Donation Category:</span>
                    <span className="font-medium text-gray-900">Student Scholarships</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-gray-100">
                    <span className="text-gray-600">Payment Method:</span>
                    <span className="font-medium text-gray-900">Credit Card (**** 1234)</span>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <span className="text-gray-600">Date & Time:</span>
                    <span className="font-medium text-gray-900">
                      {new Date().toLocaleDateString()} at {new Date().toLocaleTimeString()}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Impact Statement */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mb-8"
          >
            <Card className="bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200">
              <CardContent className="pt-6">
                <div className="text-center">
                  <h3 className="text-xl font-semibold text-blue-900 mb-3">Your Impact</h3>
                  <p className="text-blue-800 mb-4">
                    Your generous donation of $500 will help provide scholarships for deserving students, 
                    making quality education accessible to those who need it most.
                  </p>
                  <div className="flex items-center justify-center space-x-6 text-sm">
                    <div className="flex items-center space-x-2">
                      <Users className="h-5 w-5 text-blue-600" />
                      <span className="text-blue-700">~2 students supported</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="space-y-4 mb-8"
          >
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button className="bg-green-600 hover:bg-green-700">
                <Download className="h-4 w-4 mr-2" />
                Download Receipt
              </Button>
              <Button variant="outline">
                <Mail className="h-4 w-4 mr-2" />
                Email Receipt
              </Button>
              <Button variant="outline">
                <Share2 className="h-4 w-4 mr-2" />
                Share Your Impact
              </Button>
            </div>
          </motion.div>

          {/* Next Steps */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="space-y-4"
          >
            <Card className="bg-gray-50 border-gray-200">
              <CardHeader>
                <CardTitle className="text-lg">What&apos;s Next?</CardTitle>
                <CardDescription>Stay connected and see your impact</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <Link href="/events">
                    <Button variant="outline" className="w-full justify-start">
                      <ArrowRight className="h-4 w-4 mr-2" />
                      Join Alumni Events
                    </Button>
                  </Link>
                  <Link href="/directory">
                    <Button variant="outline" className="w-full justify-start">
                      <ArrowRight className="h-4 w-4 mr-2" />
                      Connect with Alumni
                    </Button>
                  </Link>
                </div>
                <div className="text-center pt-2">
                  <p className="text-sm text-gray-600 mb-3">
                    You&apos;ll receive updates on how your donation is making a difference
                  </p>
                  <Link href="/">
                    <Button variant="ghost" className="text-blue-600 hover:text-blue-700">
                      Return to Homepage
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Floating Hearts Animation */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {typeof window !== 'undefined' && [...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute"
                initial={{
                  x: Math.random() * window.innerWidth,
                  y: window.innerHeight + 50,
                  opacity: 0.7,
                }}
                animate={{
                  y: -50,
                  opacity: 0,
                }}
                transition={{
                  duration: 4 + Math.random() * 2,
                  delay: i * 0.5,
                  repeat: Infinity,
                  ease: "easeOut",
                }}
              >
                <Heart className="h-6 w-6 text-red-300 fill-current" />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
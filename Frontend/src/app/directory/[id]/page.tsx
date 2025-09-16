"use client"

import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function AlumniProfile() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-cream-50 to-light-blue-50 flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Alumni Profile</h1>
        <p className="text-gray-600 mb-6">Individual alumni profiles are being updated.</p>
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
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { 
  Heart, 
  CreditCard, 
  Target,
  GraduationCap,
  BookOpen,
  Users,
  TrendingUp,
  Check,
  DollarSign,
  Award
} from "lucide-react";
import { useRouter } from "next/navigation";

const donationCategories = [
  {
    id: "scholarship",
    title: "Student Scholarships",
    description: "Support deserving students with financial aid for their education",
    icon: GraduationCap,
    color: "from-blue-500 to-blue-600",
    raised: 850000,
    goal: 1000000,
    supporters: 342
  },
  {
    id: "infrastructure",
    title: "Campus Infrastructure",
    description: "Help improve campus facilities and learning environments",
    icon: BookOpen,
    color: "from-green-500 to-green-600",
    raised: 650000,
    goal: 800000,
    supporters: 156
  },
  {
    id: "research",
    title: "Research Programs",
    description: "Fund cutting-edge research projects and innovation labs",
    icon: Target,
    color: "from-purple-500 to-purple-600",
    raised: 420000,
    goal: 500000,
    supporters: 89
  },
  {
    id: "emergency",
    title: "Emergency Fund",
    description: "Support students facing unexpected financial hardships",
    icon: Heart,
    color: "from-red-500 to-red-600",
    raised: 180000,
    goal: 250000,
    supporters: 267
  }
];

const donationAmounts = [25, 50, 100, 250, 500, 1000];

const recentDonors = [
  { name: "Sarah Johnson", amount: 500, category: "Scholarships", time: "2 hours ago" },
  { name: "Michael Chen", amount: 250, category: "Research", time: "5 hours ago" },
  { name: "Anonymous", amount: 1000, category: "Emergency Fund", time: "1 day ago" },
  { name: "Emily Davis", amount: 100, category: "Infrastructure", time: "2 days ago" },
  { name: "David Rodriguez", amount: 300, category: "Scholarships", time: "3 days ago" }
];

export default function DonationsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("scholarship");
  const [donationAmount, setDonationAmount] = useState<number>(100);
  const [customAmount, setCustomAmount] = useState<string>("");
  const [donorName, setDonorName] = useState<string>("");
  const [donorEmail, setDonorEmail] = useState<string>("");
  const [isAnonymous, setIsAnonymous] = useState<boolean>(false);
  const [paymentDialogOpen, setPaymentDialogOpen] = useState<boolean>(false);
  const router = useRouter();

  const selectedCategoryData = donationCategories.find(cat => cat.id === selectedCategory);

  const handleAmountSelect = (amount: number) => {
    setDonationAmount(amount);
    setCustomAmount("");
  };

  const handleCustomAmountChange = (value: string) => {
    setCustomAmount(value);
    const numValue = parseFloat(value);
    if (!isNaN(numValue) && numValue > 0) {
      setDonationAmount(numValue);
    }
  };

  const handleDonate = () => {
    setPaymentDialogOpen(true);
  };

  const handlePaymentSubmit = () => {
    // Simulate payment processing
    setTimeout(() => {
      setPaymentDialogOpen(false);
      router.push("/donations/success");
    }, 2000);
  };

  const getProgressPercentage = (raised: number, goal: number) => {
    return (raised / goal) * 100;
  };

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
            <div className="text-center mb-8">
              <div className="flex items-center justify-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                  <Heart className="h-6 w-6 text-red-600" />
                </div>
                <h1 className="text-3xl font-bold text-gray-900">Support Your Alma Mater</h1>
              </div>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Your contributions help us continue to provide excellent education and support to current and future students
              </p>
            </div>

            {/* Impact Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-6 text-center">
                <DollarSign className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-blue-900">$2.8M</div>
                <div className="text-sm text-blue-700">Total Raised This Year</div>
              </div>
              <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-6 text-center">
                <Users className="h-8 w-8 text-green-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-green-900">854</div>
                <div className="text-sm text-green-700">Active Donors</div>
              </div>
              <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-6 text-center">
                <Award className="h-8 w-8 text-purple-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-purple-900">156</div>
                <div className="text-sm text-purple-700">Students Supported</div>
              </div>
              <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg p-6 text-center">
                <TrendingUp className="h-8 w-8 text-orange-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-orange-900">42%</div>
                <div className="text-sm text-orange-700">Growth vs Last Year</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Donation Form */}
          <div className="lg:col-span-2">
            {/* Donation Categories */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Choose Your Impact Area</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {donationCategories.map((category) => {
                  const Icon = category.icon;
                  const isSelected = selectedCategory === category.id;
                  const progressPercentage = getProgressPercentage(category.raised, category.goal);
                  
                  return (
                    <motion.div
                      key={category.id}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Card 
                        className={`cursor-pointer transition-all duration-300 ${
                          isSelected 
                            ? 'ring-2 ring-blue-500 shadow-lg' 
                            : 'hover:shadow-md'
                        }`}
                        onClick={() => setSelectedCategory(category.id)}
                      >
                        <CardHeader className="pb-3">
                          <div className="flex items-center space-x-3">
                            <div className={`w-10 h-10 bg-gradient-to-r ${category.color} rounded-lg flex items-center justify-center`}>
                              <Icon className="h-5 w-5 text-white" />
                            </div>
                            <div className="flex-1">
                              <CardTitle className="text-lg">{category.title}</CardTitle>
                              <CardDescription className="text-sm">
                                {category.description}
                              </CardDescription>
                            </div>
                            {isSelected && (
                              <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                                <Check className="h-4 w-4 text-white" />
                              </div>
                            )}
                          </div>
                        </CardHeader>
                        <CardContent className="pt-0">
                          <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                              <span className="text-gray-600">
                                ${category.raised.toLocaleString()} raised
                              </span>
                              <span className="font-medium">
                                ${category.goal.toLocaleString()} goal
                              </span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                              <motion.div
                                className={`bg-gradient-to-r ${category.color} h-2 rounded-full`}
                                initial={{ width: 0 }}
                                animate={{ width: `${progressPercentage}%` }}
                                transition={{ duration: 1, delay: 0.2 }}
                              />
                            </div>
                            <div className="flex justify-between text-xs text-gray-500">
                              <span>{category.supporters} supporters</span>
                              <span>{Math.round(progressPercentage)}% complete</span>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Donation Amount */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <CreditCard className="h-5 w-5" />
                  <span>Choose Your Donation Amount</span>
                </CardTitle>
                <CardDescription>
                  Supporting: {selectedCategoryData?.title}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Preset Amounts */}
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-3 block">
                    Quick Selection
                  </label>
                  <div className="grid grid-cols-3 gap-3">
                    {donationAmounts.map((amount) => (
                      <Button
                        key={amount}
                        variant={donationAmount === amount && !customAmount ? "default" : "outline"}
                        onClick={() => handleAmountSelect(amount)}
                        className="h-12"
                      >
                        ${amount}
                      </Button>
                    ))}
                  </div>
                </div>

                {/* Custom Amount */}
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">
                    Custom Amount
                  </label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      type="number"
                      placeholder="Enter amount"
                      value={customAmount}
                      onChange={(e) => handleCustomAmountChange(e.target.value)}
                      className="pl-10 h-12"
                    />
                  </div>
                </div>

                {/* Donor Information */}
                <div className="space-y-4 border-t pt-6">
                  <h3 className="font-medium text-gray-900">Donor Information</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-gray-700 mb-1 block">
                        Full Name
                      </label>
                      <Input
                        value={donorName}
                        onChange={(e) => setDonorName(e.target.value)}
                        placeholder="John Doe"
                        disabled={isAnonymous}
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700 mb-1 block">
                        Email
                      </label>
                      <Input
                        type="email"
                        value={donorEmail}
                        onChange={(e) => setDonorEmail(e.target.value)}
                        placeholder="john@example.com"
                        disabled={isAnonymous}
                      />
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      id="anonymous"
                      checked={isAnonymous}
                      onChange={(e) => setIsAnonymous(e.target.checked)}
                      className="rounded border-gray-300"
                    />
                    <label htmlFor="anonymous" className="text-sm text-gray-600">
                      Make this donation anonymous
                    </label>
                  </div>
                </div>

                {/* Donate Button */}
                <Button
                  onClick={handleDonate}
                  className="w-full h-12 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-lg"
                  disabled={donationAmount <= 0 || (!isAnonymous && (!donorName || !donorEmail))}
                >
                  <Heart className="h-5 w-5 mr-2" />
                  Donate ${donationAmount.toLocaleString()}
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              {/* Recent Donations */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Recent Donations</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {recentDonors.map((donor, index) => (
                    <div key={index} className="flex items-center justify-between py-2">
                      <div>
                        <div className="font-medium text-gray-900">{donor.name}</div>
                        <div className="text-sm text-gray-600">{donor.category}</div>
                        <div className="text-xs text-gray-500">{donor.time}</div>
                      </div>
                      <Badge variant="outline" className="bg-green-50 text-green-700">
                        ${donor.amount}
                      </Badge>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Impact Statement */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Your Impact</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 text-sm text-gray-600">
                    <div className="flex items-start space-x-2">
                      <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span>$100 can provide textbooks for 2 students for one semester</span>
                    </div>
                    <div className="flex items-start space-x-2">
                      <div className="w-1.5 h-1.5 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span>$500 can fund lab equipment for hands-on learning</span>
                    </div>
                    <div className="flex items-start space-x-2">
                      <div className="w-1.5 h-1.5 bg-purple-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span>$1000 can support a scholarship for one semester</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Tax Deductible Note */}
              <Card className="bg-blue-50 border-blue-200">
                <CardContent className="pt-6">
                  <div className="flex items-start space-x-3">
                    <Award className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <div className="text-sm text-blue-700">
                      <div className="font-medium mb-1">Tax Deductible</div>
                      <div>
                        Your donation is tax-deductible. You will receive a receipt via email for your records.
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>

      {/* Payment Processing Dialog */}
      <Dialog open={paymentDialogOpen} onOpenChange={setPaymentDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Processing Payment</DialogTitle>
            <DialogDescription>
              Please wait while we process your donation of ${donationAmount.toLocaleString()}
            </DialogDescription>
          </DialogHeader>
          <div className="flex flex-col items-center py-8">
            <div className="w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mb-4"></div>
            <p className="text-gray-600">Securing your payment...</p>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
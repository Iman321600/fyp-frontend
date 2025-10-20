"use client";

import { useState, useEffect, useRef, ChangeEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  User,
  Car,
  Settings,
  Bell,
  Edit,
  Trash2,
  LogOut,
  ChevronRight,
  Bot,
  Send,
  PlusCircle,
  CheckCircle,
  BarChart2,
  ShieldCheck,
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { Switch } from "@/components/ui/switch";
import { Progress } from "@/components/ui/progress";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";

// --- Dummy Data ---
const initialUserListings = [
  {
    id: 1,
    make: "Toyota",
    model: "Corolla",
    year: "2021",
    price: "4200000",
    mileage: "25000",
    status: "Active",
    views: 125,
    inquiries: 5,
    image:
      "https://images.unsplash.com/photo-1600359754956-b8a_d_2b_8e_4f5?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 2,
    make: "Honda",
    model: "Civic",
    year: "2022",
    price: "5600000",
    mileage: "18000",
    status: "Pending Approval",
    views: 30,
    inquiries: 1,
    image:
      "https://images.unsplash.com/photo-1605559424843-9e4a_d_1b_9c_59?auto=format&fit=crop&w=600&q=80",
  },
];
const initialNotifications = [
  {
    id: 1,
    message: "Your listing for 'Toyota Corolla' has been approved!",
    time: "2 hours ago",
    read: false,
  },
  {
    id: 2,
    message: "You have a new inquiry on your 'Honda Civic' listing.",
    time: "1 day ago",
    read: false,
  },
  {
    id: 3,
    message: "A mechanic has accepted your inspection request.",
    time: "2 days ago",
    read: true,
  },
  {
    id: 4,
    message: "Welcome to AutoSense! Complete your profile to get started.",
    time: "3 days ago",
    read: true,
  },
];
const initialUserProfile = {
  name: "Ali Hassan",
  avatar: "https://github.com/shadcn.png",
  email: "ali.hassan@example.com",
  phone: "+92 300 1234567",
  location: "Lahore, Pakistan",
  memberSince: "2021",
  profileCompletion: 80,
  stats: { listings: 5, sold: 3, rating: 4.8 },
};

type DashboardView =
  | "profile"
  | "listings"
  | "notifications"
  | "settings"
  | "assistant";

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState<DashboardView>("listings");

  // States for functionalities
  const [userListings, setUserListings] = useState(initialUserListings);
  const [notifications, setNotifications] = useState(initialNotifications);
  const [userProfile, setUserProfile] = useState(initialUserProfile);
  const [saveStatus, setSaveStatus] = useState<string | null>(null);

  // States for AI Chatbot
  const [messages, setMessages] = useState([
    {
      sender: "ai",
      text: "Hey Ali 👋 How can I help you with your car listings today?",
    },
  ]);
  const [input, setInput] = useState("");
  const chatContainerRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  const handleLogout = () => {
    router.push("/");
  };
  const handleDeleteListing = (id: number) => {
    setUserListings((currentListings) =>
      currentListings.filter((listing) => listing.id !== id)
    );
  };
  const handleEditListing = (id: number) => {
    const carToEdit = userListings.find((listing) => listing.id === id);
    if (carToEdit) {
      const queryParams = new URLSearchParams(carToEdit as any).toString();
      router.push(`/sell?${queryParams}`);
    }
  };
  const handleMarkAllRead = () => {
    setNotifications((currentNotifications) =>
      currentNotifications.map((notif) => ({ ...notif, read: true }))
    );
  };
  const handleSaveChanges = () => {
    setSaveStatus("Saving...");
    setTimeout(() => {
      setSaveStatus("Changes saved successfully!");
      setTimeout(() => setSaveStatus(null), 2000);
    }, 1000);
  };

  const sendMessage = () => {
    if (!input.trim()) return;
    const userMsg = { sender: "user", text: input };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setTimeout(() => {
      const aiReplies = [
        "Sure, I can check your listing insights!",
        "Your Honda Civic is pending admin approval 🚗",
        "AI suggests a 2% price increase for better visibility 📈",
      ];
      const random = aiReplies[Math.floor(Math.random() * aiReplies.length)];
      setMessages((prev) => [...prev, { sender: "ai", text: random }]);
    }, 1000);
  };

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop =
        chatContainerRef.current.scrollHeight;
    }
  }, [messages]);

  const mainTabs = [
    { id: "listings", label: "My Listings", icon: <Car size={16} /> },
    { id: "notifications", label: "Notifications", icon: <Bell size={16} /> },
    { id: "assistant", label: "AI Assistant", icon: <Bot size={16} /> },
  ];

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 pt-24">
      <div className="container mx-auto px-4">
        <header className="flex flex-col md:flex-row items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">My Dashboard</h1>
            <p className="text-gray-500 mt-1 text-sm">
              Welcome back, {userProfile.name}!
            </p>
          </div>
          <div className="flex items-center gap-4 mt-4 md:mt-0">
            <Link href="/sell">
              <Button className="bg-indigo-600 text-white hover:bg-indigo-700 rounded-lg font-semibold text-sm py-2 px-4">
                <PlusCircle className="mr-2 h-4 w-4" /> List a Car
              </Button>
            </Link>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  className="relative h-10 w-10 rounded-full"
                >
                  <Avatar className="h-10 w-10">
                    <AvatarImage
                      src={userProfile.avatar}
                      alt={userProfile.name}
                    />
                    <AvatarFallback>
                      {userProfile.name.slice(0, 2).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                className="w-56 bg-white/80 backdrop-blur-lg border-gray-200/80 shadow-xl"
                align="end"
                sideOffset={8}
              >
                <DropdownMenuItem disabled>
                  <p className="font-medium">{userProfile.name}</p>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => setActiveTab("profile")}>
                  My Profile
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setActiveTab("settings")}>
                  Settings
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={handleLogout}
                  className="text-red-500"
                >
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        <div className="border-b border-gray-200">
          <nav className="flex space-x-6" aria-label="Tabs">
            {mainTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as DashboardView)}
                className={cn(
                  "shrink-0 border-b-2 px-1 pb-3 text-sm font-medium flex items-center gap-2",
                  activeTab === tab.id
                    ? "border-indigo-500 text-indigo-600"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                )}
              >
                {tab.icon} {tab.label}
              </button>
            ))}
          </nav>
        </div>

        <main className="mt-8 pb-16">
          {activeTab === "assistant" && (
            <Card className="">
              <CardHeader className="p-4 flex items-center gap-3 border-b">
                <Bot className="text-indigo-500 h-5 w-5" />
                <div>
                  <CardTitle className="text-lg font-semibold">
                    AI Assistant
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent className="p-4 flex flex-col h-[65vh]">
                <div
                  ref={chatContainerRef}
                  className="flex-1 overflow-y-auto space-y-4 p-2"
                >
                  {messages.map((msg, i) => (
                    <div
                      key={i}
                      className={`flex ${
                        msg.sender === "user" ? "justify-end" : "justify-start"
                      }`}
                    >
                      <div
                        className={`max-w-[80%] px-3 py-2 rounded-lg text-sm ${
                          msg.sender === "user"
                            ? "bg-indigo-600 text-white"
                            : "bg-gray-200 text-gray-800"
                        }`}
                      >
                        {msg.text}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="flex items-center gap-2 mt-4">
                  <Input
                    placeholder="Ask anything..."
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    className="flex-1 rounded-lg bg-gray-100 border-gray-300 h-10 text-sm"
                    onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                  />
                  <Button
                    onClick={sendMessage}
                    size="icon"
                    className="bg-indigo-600 hover:bg-indigo-700 text-white h-10 w-10 flex-shrink-0"
                  >
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {activeTab === "listings" && (
            <div className="animate-fadeIn">
              {userListings.length > 0 ? (
                <div className="space-y-4">
                  {userListings.map((car) => (
                    <Card
                      key={car.id}
                      className="flex flex-col md:flex-row items-start md:items-center justify-between p-4 rounded-xl hover:border-gray-300 transition-colors"
                    >
                      <div className="flex items-center gap-4 mb-4 md:mb-0 w-full md:w-auto">
                        <Image
                          src={car.image}
                          alt={car.make}
                          width={80}
                          height={54}
                          className="h-14 w-20 object-cover rounded-md"
                        />
                        <div>
                          <p className="font-semibold text-base text-gray-900">
                            {car.make} {car.model}
                          </p>
                          <p
                            className={`text-xs font-semibold ${
                              car.status === "Active"
                                ? "text-green-600"
                                : "text-yellow-600"
                            }`}
                          >
                            {car.status}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-6 w-full md:w-auto justify-between mt-4 md:mt-0">
                        <div className="text-center">
                          <p className="text-xs text-gray-500">Views</p>
                          <p className="font-semibold text-sm text-gray-900">
                            {car.views}
                          </p>
                        </div>
                        <div className="text-center">
                          <p className="text-xs text-gray-500">Inquiries</p>
                          <p className="font-semibold text-sm text-gray-900">
                            {car.inquiries}
                          </p>
                        </div>
                        <div className="flex space-x-2">
                          <Button
                            onClick={() => handleEditListing(car.id)}
                            variant="outline"
                            size="icon"
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            onClick={() => handleDeleteListing(car.id)}
                            variant="destructive"
                            size="icon"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              ) : (
                <div className="text-center py-16">
                  <Car className="mx-auto h-12 w-12 text-gray-400" />
                  <h3 className="mt-4 text-base font-medium text-gray-900">
                    No Listings Yet
                  </h3>
                  <p className="mt-1 text-sm text-gray-500">
                    You haven't listed any cars for sale.
                  </p>
                </div>
              )}
            </div>
          )}

          {activeTab === "profile" && (
            <Card>
              <CardHeader>
                <CardTitle className="text-xl font-bold">My Profile</CardTitle>
                <CardDescription>
                  This is how your public profile appears to other users.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                  <Card>
                    <CardHeader>
                      <BarChart2 className="h-5 w-5 text-indigo-500 mb-2" />
                      <CardTitle className="text-base">
                        Total Listings
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="text-2xl font-bold">
                      {userProfile.stats.listings}
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader>
                      <Car className="h-5 w-5 text-green-500 mb-2" />
                      <CardTitle className="text-base">Cars Sold</CardTitle>
                    </CardHeader>
                    <CardContent className="text-2xl font-bold">
                      {userProfile.stats.sold}
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader>
                      <ShieldCheck className="h-5 w-5 text-yellow-500 mb-2" />
                      <CardTitle className="text-base">Seller Rating</CardTitle>
                    </CardHeader>
                    <CardContent className="text-2xl font-bold">
                      {userProfile.stats.rating} ★
                    </CardContent>
                  </Card>
                </div>
                <div className="space-y-3">
                  <Label>Profile Completion</Label>
                  <Progress
                    value={userProfile.profileCompletion}
                    className="w-full h-2"
                  />
                  <p className="text-xs text-muted-foreground">
                    Complete your profile to gain more trust from buyers.
                  </p>
                </div>
              </CardContent>
            </Card>
          )}

          {activeTab === "notifications" && (
            <div className="animate-fadeIn">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold text-gray-900">
                  Notifications
                </h2>
                <Button onClick={handleMarkAllRead} variant="outline" size="sm">
                  Mark all as read
                </Button>
              </div>
              <div className="space-y-3">
                {notifications.map((notif) => (
                  <div
                    key={notif.id}
                    className={cn(
                      "flex items-start gap-3 p-3 rounded-lg border",
                      !notif.read && "bg-indigo-50"
                    )}
                  >
                    <div
                      className={cn(
                        "h-2 w-2 rounded-full mt-1.5 flex-shrink-0",
                        !notif.read
                          ? "bg-indigo-500 animate-pulse"
                          : "bg-transparent"
                      )}
                    ></div>
                    <div className="grid gap-0.5">
                      <p className="font-medium text-sm">{notif.message}</p>
                      <p className="text-xs text-gray-500">{notif.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "settings" && (
            <Card className="">
              <CardHeader>
                <CardTitle className="text-xl font-bold">
                  Account Settings
                </CardTitle>
                <CardDescription>
                  Update your profile and notification preferences.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-8">
                <div>
                  <h3 className="font-semibold mb-4 text-base">
                    Personal Information
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Full Name</Label>
                      <Input
                        value={userProfile.name}
                        onChange={(e) =>
                          setUserProfile({
                            ...userProfile,
                            name: e.target.value,
                          })
                        }
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Email</Label>
                      <Input value={userProfile.email} disabled />
                    </div>
                    <div className="space-y-2">
                      <Label>Phone Number</Label>
                      <Input
                        value={userProfile.phone}
                        onChange={(e) =>
                          setUserProfile({
                            ...userProfile,
                            phone: e.target.value,
                          })
                        }
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Location</Label>
                      <Input
                        value={userProfile.location}
                        onChange={(e) =>
                          setUserProfile({
                            ...userProfile,
                            location: e.target.value,
                          })
                        }
                      />
                    </div>
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold mb-4 text-base">
                    Notification Settings
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <Label htmlFor="email-notifs" className="text-sm">
                        Email Notifications
                      </Label>
                      <Switch id="email-notifs" defaultChecked />
                    </div>
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <Label htmlFor="sms-notifs" className="text-sm">
                        SMS Notifications
                      </Label>
                      <Switch id="sms-notifs" />
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <Button
                    onClick={handleSaveChanges}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg"
                  >
                    Save Changes
                  </Button>
                  {saveStatus && (
                    <p className="text-sm text-green-600 flex items-center gap-1">
                      <CheckCircle size={16} /> {saveStatus}
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>
          )}
        </main>
      </div>
    </div>
  );
}

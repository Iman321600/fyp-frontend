"use client";

import { useState, KeyboardEvent, useMemo, useEffect } from "react";
import {
  Wrench,
  Check,
  X,
  MapPin,
  Clock,
  Car,
  Star,
  CheckCircle,
  Map,
  User,
  Phone,
  ChevronsUpDown,
  FileText,
  Camera,
  MessageSquare,
  ShieldCheck,
  AlertTriangle,
  Calendar as CalendarIcon,
  DollarSign,
  Banknote,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Label } from "@/components/ui/label";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetFooter,
} from "@/components/ui/sheet";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Calendar } from "@/components/ui/calendar";
import { InspectionForm, ReportData } from "./components/InspectionForm";
import { InspectionReport } from "./components/InspectionReport";
import { ScheduleCalendar, CalendarEvent } from "./components/ScheduleCalendar";
import { EarningsTab } from "./components/EarningsTab";
import { Notifications, Notification } from "./components/Notifications";
import { format, isToday } from "date-fns";
import { Textarea } from "@/components/ui/textarea";

// --- Dummy Data ---
const initialRequests = [
  {
    id: "REQ-001",
    car: "Honda Civic 2021",
    customer: { name: "Ali Hassan", phone: "0300-1234567" },
    location: "Gulberg, Lahore",
    status: "Pending",
    time: "Today, 4:00 PM",
  },
];
const today = new Date("2025-10-17T18:00:00");
const initialUpcoming = [
  {
    id: "REQ-004",
    car: "MG HS",
    customer: { name: "Zain Ahmed", phone: "0333-1122334" },
    location: "Model Town, Lahore",
    status: "Accepted",
    start: today,
    end: new Date(today.getTime() + 60 * 60 * 1000),
    time: format(today, "p"),
  },
];
const initialCompleted = [
  {
    id: "REQ-101",
    car: "Suzuki Alto",
    customer: { name: "Kashif Mehmood", phone: "0301-1112222" },
    location: "Wapda Town",
    status: "Completed",
    time: "Oct 15, 2025",
    payment: 2000,
    start: new Date(2025, 9, 15),
  },
];
const SKILLS_FRAMEWORK = [
  { value: "engine diagnostics", label: "Engine Diagnostics" },
  { value: "suspension repair", label: "Suspension Repair" },
];
const SERVICE_AREAS_FRAMEWORK = [
  { value: "gulberg", label: "Gulberg" },
  { value: "dha", label: "DHA" },
];
const initialMechanicProfile = {
  name: "Muneer Khan",
  avatar: "https://randomuser.me/api/portraits/men/75.jpg",
  rating: 4.9,
  skills: ["Engine Diagnostics", "Suspension Repair"],
  serviceAreas: ["Gulberg", "DHA"],
  stats: { totalInspections: 132, weeklyEarnings: "15,000" },
};
const reviews = [
  {
    name: "Ali Hassan",
    rating: 5,
    comment: "Very professional and thorough inspection.",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
  },
];

type Job = (typeof initialRequests)[0] & {
  payment?: number;
  report?: ReportData;
  start?: Date;
  end?: Date;
};

interface PayoutSettings {
  accountTitle: string;
  iban: string;
  bankName: string;
}

export default function MechanicDashboardPage() {
  const [requests, setRequests] = useState<Job[]>(initialRequests);
  const [upcoming, setUpcoming] = useState<Job[]>(initialUpcoming);
  const [completed, setCompleted] = useState<Job[]>(initialCompleted);
  const [isOnline, setIsOnline] = useState(true);
  const [mechanicProfile, setMechanicProfile] = useState(
    initialMechanicProfile
  );
  const [saveStatus, setSaveStatus] = useState<string | null>(null);
  const [openSkillsPopover, setOpenSkillsPopover] = useState(false);
  const [skillsSearch, setSkillsSearch] = useState("");
  const [openAreasPopover, setOpenAreasPopover] = useState(false);
  const [areasSearch, setAreasSearch] = useState("");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [jobToComplete, setJobToComplete] = useState<Job | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(
    new Date("2025-10-17")
  );
  const [selectedEventId, setSelectedEventId] = useState<string | null>(null);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [payoutSettings, setPayoutSettings] = useState<PayoutSettings>({
    accountTitle: "Muneer Khan",
    iban: "PK36 HABB 0012 3456 7890 1234",
    bankName: "HBL",
  });
  const [payoutSaveStatus, setPayoutSaveStatus] = useState<string | null>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      const newRequestId = `REQ-${Date.now().toString().slice(-4)}`;
      const newRequest: Job = {
        id: newRequestId,
        car: "Toyota Vitz 2019",
        customer: { name: "Ahmad Ali", phone: "0345-1234567" },
        location: "Johar Town, Lahore",
        status: "Pending",
        time: `Today, ${format(new Date(), "p")}`,
      };
      const newNotification: Notification = {
        id: `notif-${newRequestId}`,
        type: "new_request",
        title: `New Job: ${newRequest.car}`,
        description: `${newRequest.customer.name} has requested an inspection in ${newRequest.location}.`,
        avatar: "https://via.placeholder.com/150/800080/FFFFFF?Text=Vitz",
        read: false,
      };
      setRequests((prev) => [newRequest, ...prev]);
      setNotifications((prev) => [newNotification, ...prev]);
    }, 15000);
    return () => clearInterval(interval);
  }, []);

  const calendarEvents = useMemo(() => {
    return upcoming.map((job) => ({
      title: job.car,
      start: job.start!,
      end: job.end!,
      resource: job,
    }));
  }, [upcoming]);

  const jobsForSelectedDate = useMemo(() => {
    if (!selectedDate) return [];
    return upcoming
      .filter(
        (job) =>
          format(job.start!, "yyyy-MM-dd") ===
          format(selectedDate, "yyyy-MM-dd")
      )
      .sort((a, b) => a.start!.getTime() - b.start!.getTime());
  }, [upcoming, selectedDate]);

  const handleSelectEvent = (event: CalendarEvent) => {
    setSelectedDate(event.start);
    setSelectedEventId(event.resource.id);
  };

  const handleAccept = (id: string) => {
    const requestToMove = requests.find((req) => req.id === id);
    if (requestToMove) {
      setRequests((current) => current.filter((req) => req.id !== id));
      const now = new Date();
      setUpcoming((current) => [
        {
          ...requestToMove,
          status: "Accepted",
          start: now,
          end: new Date(now.getTime() + 60 * 60 * 1000),
        },
        ...current,
      ]);
    }
  };

  const handleDecline = (id: string) => {
    setRequests((current) => current.filter((req) => req.id !== id));
  };

  const handleOpenCompleteForm = (job: Job) => {
    setJobToComplete(job);
    setIsFormOpen(true);
  };

  const handleCompleteSubmit = (reportData: ReportData) => {
    if (!jobToComplete) return;
    const jobToMove = upcoming.find((job) => job.id === jobToComplete.id);
    if (jobToMove) {
      setUpcoming((current) =>
        current.filter((job) => job.id !== jobToComplete.id)
      );
      const newCompletedJob: Job = {
        ...jobToMove,
        status: "Completed",
        time: "Just now",
        payment: reportData.earnings,
        report: reportData,
      };
      setCompleted((current) => [newCompletedJob, ...current]);
    }
    setIsFormOpen(false);
    setJobToComplete(null);
  };

  const handleGetDirections = (location: string) => {
    window.open(
      `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
        location
      )}`,
      "_blank"
    );
  };

  const handleProfileSave = () => {
    setSaveStatus("Saving...");
    setTimeout(() => {
      setSaveStatus("Profile saved successfully!");
      setTimeout(() => setSaveStatus(null), 2000);
    }, 1000);
  };

  const handlePayoutSave = () => {
    setPayoutSaveStatus("Saving...");
    setTimeout(() => {
      setPayoutSaveStatus("Payout details saved!");
      setTimeout(() => setPayoutSaveStatus(null), 2000);
    }, 1000);
  };

  const handleSkillSelect = (skillLabel: string) => {
    if (!mechanicProfile.skills.includes(skillLabel)) {
      setMechanicProfile({
        ...mechanicProfile,
        skills: [...mechanicProfile.skills, skillLabel],
      });
    }
    setSkillsSearch("");
  };

  const handleSkillUnselect = (skill: string) => {
    setMechanicProfile({
      ...mechanicProfile,
      skills: mechanicProfile.skills.filter((s) => s !== skill),
    });
  };

  const handleSkillsKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && skillsSearch) {
      e.preventDefault();
      const newSkill = skillsSearch.trim();
      if (
        newSkill &&
        !mechanicProfile.skills
          .map((s) => s.toLowerCase())
          .includes(newSkill.toLowerCase())
      ) {
        handleSkillSelect(newSkill);
      }
    }
  };

  const handleAreaSelect = (areaLabel: string) => {
    if (!mechanicProfile.serviceAreas.includes(areaLabel)) {
      setMechanicProfile({
        ...mechanicProfile,
        serviceAreas: [...mechanicProfile.serviceAreas, areaLabel],
      });
    }
    setAreasSearch("");
  };

  const handleAreaUnselect = (area: string) => {
    setMechanicProfile({
      ...mechanicProfile,
      serviceAreas: mechanicProfile.serviceAreas.filter((a) => a !== area),
    });
  };

  const handleAreasKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && areasSearch) {
      e.preventDefault();
      const newArea = areasSearch.trim();
      if (
        newArea &&
        !mechanicProfile.serviceAreas
          .map((a) => a.toLowerCase())
          .includes(newArea.toLowerCase())
      ) {
        handleAreaSelect(newArea);
      }
    }
  };

  const JobDetailSheet = ({ job }: { job: Job }) => (
    <SheetContent>...restored...</SheetContent>
  );
  const RequestCard = ({ req }: { req: Job }) => <Card>...restored...</Card>;

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 pt-24 pb-16">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Mechanic Dashboard
          </h1>
          <p className="text-gray-500 mt-1">
            Manage your inspection jobs and schedule.
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          <main className="lg:col-span-2">
            <Tabs defaultValue="upcoming" className="w-full">
              <TabsList className="grid w-full grid-cols-3 md:grid-cols-5 mb-6 bg-gray-100 p-1 rounded-lg">
                <TabsTrigger value="new_requests">New Requests</TabsTrigger>
                <TabsTrigger value="upcoming">Schedule</TabsTrigger>
                <TabsTrigger value="earnings">
                  <DollarSign className="mr-1 h-4 w-4" />
                  Earnings
                </TabsTrigger>
                <TabsTrigger value="completed">History</TabsTrigger>
                <TabsTrigger value="profile">My Profile</TabsTrigger>
              </TabsList>

              <TabsContent value="new_requests" className="space-y-4">
                {requests.length > 0 ? (
                  requests.map((req) => <RequestCard key={req.id} req={req} />)
                ) : (
                  <div className="text-center py-16 border-2 border-dashed rounded-xl bg-white">
                    <Wrench className="mx-auto h-12 w-12 text-gray-300 mb-3" />
                    <p className="text-lg font-medium text-gray-500">
                      No new requests.
                    </p>
                    <p className="text-sm mt-1 text-gray-400">
                      You're all caught up!
                    </p>
                  </div>
                )}
              </TabsContent>

              <TabsContent value="upcoming">
                <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 items-start">
                  <div className="xl:col-span-2">
                    <ScheduleCalendar
                      events={calendarEvents}
                      onSelectDate={(date) => setSelectedDate(date)}
                      onSelectEvent={handleSelectEvent}
                      date={selectedDate || new Date()}
                      onNavigate={(newDate) => setSelectedDate(newDate)}
                    />
                  </div>
                  <div className="xl:col-span-1">
                    <Card className="shadow-md border">
                      <CardHeader>
                        <CardTitle>
                          Agenda for{" "}
                          {selectedDate
                            ? isToday(selectedDate)
                              ? "Today"
                              : format(selectedDate, "do MMMM")
                            : "Select a Date"}
                        </CardTitle>
                        <div className="flex items-center space-x-2 pt-2">
                          <Popover>
                            <PopoverTrigger asChild>
                              <Button
                                variant={"outline"}
                                className={cn(
                                  "w-full justify-start text-left font-normal",
                                  !selectedDate && "text-muted-foreground"
                                )}
                              >
                                <CalendarIcon className="mr-2 h-4 w-4" />
                                {selectedDate ? (
                                  format(selectedDate, "PPP")
                                ) : (
                                  <span>Pick a date</span>
                                )}
                              </Button>
                            </PopoverTrigger>
                            <PopoverContent
                              className="w-auto p-0"
                              align="start"
                            >
                              <Calendar
                                mode="single"
                                selected={selectedDate}
                                onSelect={setSelectedDate}
                                initialFocus
                              />
                            </PopoverContent>
                          </Popover>
                          <Button
                            variant="outline"
                            onClick={() => setSelectedDate(new Date())}
                          >
                            Today
                          </Button>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-4 pr-2 max-h-[500px] overflow-y-auto">
                        {jobsForSelectedDate.length > 0 ? (
                          jobsForSelectedDate.map((job) => (
                            <div
                              key={job.id}
                              className={cn(
                                "relative pl-8 pr-4 py-3 rounded-lg border transition-all duration-300",
                                selectedEventId === job.id
                                  ? "bg-purple-50 border-purple-400 shadow-md"
                                  : "bg-white"
                              )}
                              onClick={() => setSelectedEventId(job.id)}
                            >
                              <div className="absolute top-5 left-3.5 h-3 w-3 bg-purple-600 rounded-full border-4 border-white"></div>
                              <div className="absolute top-7 left-[17px] h-full w-0.5 bg-gray-200"></div>
                              <p className="font-semibold">{job.car}</p>
                              <p className="text-sm text-gray-600 flex items-center">
                                <Clock size={14} className="mr-2" />
                                {format(job.start!, "p")} -{" "}
                                {format(job.end!, "p")}
                              </p>
                              <p className="text-sm text-gray-500 mt-1">
                                {job.customer.name} - {job.location}
                              </p>
                              <div className="flex justify-end items-center space-x-2 pt-2 mt-2 border-t">
                                <Sheet>
                                  <SheetTrigger asChild>
                                    <Button variant="ghost" size="sm">
                                      Details
                                    </Button>
                                  </SheetTrigger>
                                  <JobDetailSheet job={job} />
                                </Sheet>
                                <Button
                                  size="sm"
                                  className="bg-purple-600 hover:bg-purple-700 text-white"
                                  onClick={() => handleOpenCompleteForm(job)}
                                >
                                  Complete
                                </Button>
                              </div>
                            </div>
                          ))
                        ) : (
                          <div className="text-center py-16">
                            <CalendarIcon className="mx-auto h-16 w-16 text-gray-300" />
                            <p className="mt-4 text-gray-500">
                              No jobs scheduled for this day.
                            </p>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="earnings">
                <EarningsTab completedJobs={completed} />
              </TabsContent>

              <TabsContent value="completed" className="space-y-4">
                {completed.map((req) => (
                  <Card
                    key={req.id}
                    className="hover:shadow-lg transition-shadow"
                  >
                    <CardContent className="p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                      <div>
                        <p className="font-semibold text-gray-900">{req.car}</p>
                        <p className="text-sm text-gray-500">
                          Customer: {req.customer.name}
                        </p>
                        <div className="text-sm text-gray-500 flex items-center gap-2 mt-1">
                          <MapPin size={14} />
                          {req.location}
                        </div>
                      </div>
                      <div className="flex items-center justify-end space-x-4 w-full sm:w-auto mt-4 sm:mt-0">
                        <div className="text-sm text-gray-500 text-right">
                          <p>Earned</p>
                          <p className="font-semibold text-green-600 text-lg">
                            PKR {req.payment}
                          </p>
                        </div>
                        <Sheet>
                          <SheetTrigger asChild>
                            <Button variant="outline" size="sm">
                              <FileText className="mr-2 h-4 w-4" />
                              View Report
                            </Button>
                          </SheetTrigger>
                          <SheetContent className="bg-gray-50 sm:max-w-[650px] overflow-y-auto">
                            <SheetHeader className="text-left mb-6">
                              <SheetTitle className="text-2xl font-bold">
                                Inspection Report
                              </SheetTitle>
                              <SheetDescription>
                                Summary for job #{req.id} on {req.car}.
                              </SheetDescription>
                            </SheetHeader>
                            <InspectionReport job={req} />
                          </SheetContent>
                        </Sheet>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </TabsContent>

              <TabsContent value="profile" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Edit Profile</CardTitle>
                    <CardDescription>
                      Keep your information up to date for customers.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label>Full Name</Label>
                      <Input
                        value={mechanicProfile.name}
                        onChange={(e) =>
                          setMechanicProfile({
                            ...mechanicProfile,
                            name: e.target.value,
                          })
                        }
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Skills</Label>
                      <Popover
                        open={openSkillsPopover}
                        onOpenChange={setOpenSkillsPopover}
                      >
                        <PopoverTrigger asChild>
                          <Button
                            variant="outline"
                            role="combobox"
                            aria-expanded={openSkillsPopover}
                            className="w-full justify-between h-auto"
                          >
                            <div className="flex gap-2 flex-wrap">
                              {mechanicProfile.skills.length > 0
                                ? mechanicProfile.skills.map((skill) => (
                                    <Badge
                                      key={skill}
                                      variant="secondary"
                                      className="rounded-sm"
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        handleSkillUnselect(skill);
                                      }}
                                    >
                                      {skill}
                                      <X className="ml-1 h-3 w-3" />
                                    </Badge>
                                  ))
                                : "Select skills..."}
                            </div>
                            <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-[--radix-popover-trigger-width] p-0">
                          <Command>
                            <CommandInput
                              placeholder="Search or add a new skill..."
                              value={skillsSearch}
                              onValueChange={setSkillsSearch}
                              onKeyDown={handleSkillsKeyDown}
                            />
                            <CommandList>
                              <CommandEmpty>
                                {skillsSearch
                                  ? `Press Enter to add "${skillsSearch}"`
                                  : "No skills found."}
                              </CommandEmpty>
                              <CommandGroup>
                                {SKILLS_FRAMEWORK.map((skill) => (
                                  <CommandItem
                                    key={skill.value}
                                    value={skill.label}
                                    onSelect={() => {
                                      handleSkillSelect(skill.label);
                                      setOpenSkillsPopover(false);
                                    }}
                                  >
                                    <Check
                                      className={cn(
                                        "mr-2 h-4 w-4",
                                        mechanicProfile.skills.includes(
                                          skill.label
                                        )
                                          ? "opacity-100"
                                          : "opacity-0"
                                      )}
                                    />
                                    {skill.label}
                                  </CommandItem>
                                ))}
                              </CommandGroup>
                            </CommandList>
                          </Command>
                        </PopoverContent>
                      </Popover>
                    </div>
                    <div className="space-y-2">
                      <Label>Service Areas</Label>
                      <Popover
                        open={openAreasPopover}
                        onOpenChange={setOpenAreasPopover}
                      >
                        <PopoverTrigger asChild>
                          <Button
                            variant="outline"
                            role="combobox"
                            aria-expanded={openAreasPopover}
                            className="w-full justify-between h-auto"
                          >
                            <div className="flex gap-2 flex-wrap">
                              {mechanicProfile.serviceAreas.length > 0
                                ? mechanicProfile.serviceAreas.map((area) => (
                                    <Badge
                                      key={area}
                                      variant="secondary"
                                      className="rounded-sm"
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        handleAreaUnselect(area);
                                      }}
                                    >
                                      {area}
                                      <X className="ml-1 h-3 w-3" />
                                    </Badge>
                                  ))
                                : "Select service areas..."}
                            </div>
                            <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-[--radix-popover-trigger-width] p-0">
                          <Command>
                            <CommandInput
                              placeholder="Search or add a new area..."
                              value={areasSearch}
                              onValueChange={setAreasSearch}
                              onKeyDown={handleAreasKeyDown}
                            />
                            <CommandList>
                              <CommandEmpty>
                                {areasSearch
                                  ? `Press Enter to add "${areasSearch}"`
                                  : "No areas found."}
                              </CommandEmpty>
                              <CommandGroup>
                                {SERVICE_AREAS_FRAMEWORK.map((area) => (
                                  <CommandItem
                                    key={area.value}
                                    value={area.label}
                                    onSelect={() => {
                                      handleAreaSelect(area.label);
                                      setOpenAreasPopover(false);
                                    }}
                                  >
                                    <Check
                                      className={cn(
                                        "mr-2 h-4 w-4",
                                        mechanicProfile.serviceAreas.includes(
                                          area.label
                                        )
                                          ? "opacity-100"
                                          : "opacity-0"
                                      )}
                                    />
                                    {area.label}
                                  </CommandItem>
                                ))}
                              </CommandGroup>
                            </CommandList>
                          </Command>
                        </PopoverContent>
                      </Popover>
                    </div>
                    <div className="flex items-center gap-4">
                      <Button onClick={handleProfileSave}>Save Profile</Button>
                      {saveStatus && (
                        <p className="text-sm text-green-600 flex items-center gap-1">
                          <CheckCircle size={16} /> {saveStatus}
                        </p>
                      )}
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Banknote className="mr-2 h-5 w-5 text-purple-600" />{" "}
                      Payout Settings
                    </CardTitle>
                    <CardDescription>
                      Enter your bank details to receive payments.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="accountTitle">Account Title</Label>
                      <Input
                        id="accountTitle"
                        value={payoutSettings.accountTitle}
                        onChange={(e) =>
                          setPayoutSettings({
                            ...payoutSettings,
                            accountTitle: e.target.value,
                          })
                        }
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="iban">IBAN / Account Number</Label>
                      <Input
                        id="iban"
                        value={payoutSettings.iban}
                        onChange={(e) =>
                          setPayoutSettings({
                            ...payoutSettings,
                            iban: e.target.value,
                          })
                        }
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="bankName">Bank Name</Label>
                      <Input
                        id="bankName"
                        placeholder="e.g., HBL, Meezan Bank"
                        value={payoutSettings.bankName}
                        onChange={(e) =>
                          setPayoutSettings({
                            ...payoutSettings,
                            bankName: e.target.value,
                          })
                        }
                      />
                    </div>
                    <div className="flex items-center gap-4 pt-2">
                      <Button
                        className="bg-purple-600 hover:bg-purple-700 text-white"
                        onClick={handlePayoutSave}
                      >
                        Save Payout Details
                      </Button>
                      {payoutSaveStatus && (
                        <p className="text-sm text-green-600 flex items-center gap-1">
                          <CheckCircle size={16} /> {payoutSaveStatus}
                        </p>
                      )}
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle>My Reviews</CardTitle>
                    <CardDescription>
                      Here's what customers are saying about you.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {reviews.map((review) => (
                      <div
                        key={review.name}
                        className="flex items-start gap-4 border-b pb-4 last:border-b-0"
                      >
                        <Avatar>
                          <AvatarImage src={review.avatar} />
                          <AvatarFallback>
                            {review.name.slice(0, 2)}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <div className="flex justify-between items-center">
                            <p className="font-semibold">{review.name}</p>
                            <div className="flex text-yellow-400">
                              {Array.from({ length: review.rating }).map(
                                (_, i) => (
                                  <Star
                                    key={i}
                                    className="h-4 w-4 fill-current"
                                  />
                                )
                              )}
                            </div>
                          </div>
                          <p className="text-gray-600 mt-1 text-sm">
                            {review.comment}
                          </p>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </main>
          <aside className="lg:col-span-1">
            <div className="sticky top-28 space-y-6">
              <Card className="shadow-md border">
                <CardHeader className="flex flex-row items-center justify-between p-4">
                  <div className="flex items-center gap-4">
                    <Avatar className="h-12 w-12 border-2 border-purple-100">
                      <AvatarImage
                        src={mechanicProfile.avatar}
                        alt={mechanicProfile.name}
                      />
                      <AvatarFallback>
                        {mechanicProfile.name.slice(0, 2).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <CardTitle className="text-lg font-bold">
                        {mechanicProfile.name}
                      </CardTitle>
                      <div className="flex items-center gap-1 text-xs text-yellow-500 mt-1">
                        <Star className="h-3 w-3 fill-current" />{" "}
                        {mechanicProfile.rating} (
                        {mechanicProfile.stats.totalInspections} reviews)
                      </div>
                    </div>
                  </div>
                  <Notifications
                    notifications={notifications}
                    setNotifications={setNotifications}
                  />
                </CardHeader>
                <CardContent className="p-4 border-t">
                  <div className="flex items-center justify-between p-2 rounded-lg bg-gray-100">
                    <Label htmlFor="online-status" className="font-semibold">
                      {isOnline ? "Online for Jobs" : "Offline"}
                    </Label>
                    <Switch
                      id="online-status"
                      checked={isOnline}
                      onCheckedChange={setIsOnline}
                    />
                  </div>
                </CardContent>
              </Card>
              <Card className="shadow-md border">
                <CardHeader>
                  <CardTitle className="text-lg font-semibold">
                    Weekly Stats
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between items-center">
                    <p className="text-gray-600">Earnings</p>
                    <p className="font-bold text-green-600">
                      PKR {mechanicProfile.stats.weeklyEarnings}
                    </p>
                  </div>
                  <div className="flex justify-between items-center">
                    <p className="text-gray-600">Jobs Completed</p>
                    <p className="font-bold text-purple-600">
                      {completed.length}
                    </p>
                  </div>
                  <div className="flex justify-between items-center">
                    <p className="text-gray-600">New Requests</p>
                    <p className="font-bold text-yellow-600">
                      {requests.length}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </aside>
        </div>
      </div>
      <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
        <DialogContent className="sm:max-w-[800px]">
          <DialogHeader>
            <DialogTitle className="text-2xl">
              Create Inspection Report
            </DialogTitle>
            <DialogDescription>
              Fill out the details for job #{jobToComplete?.id} for the vehicle:{" "}
              {jobToComplete?.car}.
            </DialogDescription>
          </DialogHeader>
          <InspectionForm onSubmit={handleCompleteSubmit} />
        </DialogContent>
      </Dialog>
    </div>
  );
}

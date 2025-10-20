// src/app/mechanic/components/InspectionReport.tsx
"use client";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ReportData } from "./InspectionForm"; // Form se type import kar rahe hain
import {
  Car,
  User,
  MapPin,
  Clock,
  MessageSquare,
  Camera,
  ShieldCheck,
  AlertTriangle,
  Wrench,
} from "lucide-react";

interface Job {
  id: string;
  car: string;
  customer: { name: string };
  location: string;
  time: string;
  report?: ReportData;
}

interface InspectionReportProps {
  job: Job;
}

// Helper component to show correct badge based on status
const StatusBadge = ({ status }: { status: string }) => {
  if (status === "good") {
    return (
      <Badge className="bg-green-100 text-green-800">
        <ShieldCheck className="mr-1 h-3 w-3" />
        Good
      </Badge>
    );
  }
  if (status === "fair") {
    return (
      <Badge className="bg-orange-100 text-orange-800">
        <AlertTriangle className="mr-1 h-3 w-3" />
        Fair
      </Badge>
    );
  }
  return (
    <Badge className="bg-red-100 text-red-800">
      <Wrench className="mr-1 h-3 w-3" />
      Needs Repair
    </Badge>
  );
};

export function InspectionReport({ job }: InspectionReportProps) {
  // Agar report exist nahi karti (purane data ke liye fallback)
  if (!job.report) {
    return <p>No report data available for this job.</p>;
  }

  const checklistItems = [
    { id: "engine", label: "Engine Condition" },
    { id: "brakes", label: "Brake System" },
    { id: "suspension", label: "Suspension & Steering" },
    { id: "tires", label: "Tires & Wheels" },
    { id: "electronics", label: "Electronics" },
  ];

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Inspection Summary</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-2 gap-4 text-sm">
          <div className="flex items-center gap-2">
            <Car size={16} />
            <div>
              <p className="font-semibold">{job.car}</p>
              <p className="text-gray-500">Vehicle</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <User size={16} />
            <div>
              <p className="font-semibold">{job.customer.name}</p>
              <p className="text-gray-500">Customer</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <MapPin size={16} />
            <div>
              <p className="font-semibold">{job.location}</p>
              <p className="text-gray-500">Location</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Clock size={16} />
            <div>
              <p className="font-semibold">{job.time}</p>
              <p className="text-gray-500">Date</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Checklist Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {checklistItems.map((item) => (
            <div
              key={item.id}
              className="flex justify-between items-center text-sm"
            >
              <p>{item.label}</p>
              <StatusBadge status={job.report?.checklist[item.id] || "good"} />
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <MessageSquare size={16} />
            Mechanic's Notes
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-gray-700 italic">
            {job.report.notes || "No notes provided."}
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <Camera size={16} />
            Uploaded Photos
          </CardTitle>
        </CardHeader>
        <CardContent>
          {job.report.photos && job.report.photos.length > 0 ? (
            <p className="text-sm text-gray-600">
              {job.report.photos.length} photo(s) uploaded.
            </p>
          ) : (
            <p className="text-sm text-gray-500">
              No photos were uploaded for this inspection.
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

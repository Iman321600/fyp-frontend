"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export interface ReportData {
  checklist: Record<string, "good" | "fair" | "needs_repair">;
  notes: string;
  photos: FileList | null;
  earnings: number;
}

interface InspectionFormProps {
  onSubmit: (reportData: ReportData) => void;
}

const checklistItems = [
  { id: "engine", label: "Engine Condition" },
  { id: "brakes", label: "Brake System" },
  { id: "suspension", label: "Suspension & Steering" },
  { id: "tires", label: "Tires & Wheels" },
  { id: "electronics", label: "Electronics" },
];

export function InspectionForm({ onSubmit }: InspectionFormProps) {
  const [reportData, setReportData] = useState<ReportData>({
    checklist: {
      engine: "good",
      brakes: "good",
      suspension: "good",
      tires: "good",
      electronics: "good",
    },
    notes: "",
    photos: null,
    earnings: 0,
  });

  const handleChecklistChange = (
    itemId: string,
    value: "good" | "fair" | "needs_repair"
  ) => {
    setReportData((prev) => ({
      ...prev,
      checklist: { ...prev.checklist, [itemId]: value },
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (reportData.earnings <= 0) {
      alert("Please enter a valid earning amount.");
      return;
    }
    onSubmit(reportData);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6 max-h-[70vh] overflow-y-auto pr-4"
    >
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Inspection Checklist</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {checklistItems.map((item) => (
            <div
              key={item.id}
              className="grid grid-cols-1 sm:grid-cols-4 items-center gap-4 border-b pb-3 last:border-0 last:pb-0"
            >
              <Label className="col-span-1 sm:col-span-2">{item.label}</Label>
              <RadioGroup
                defaultValue="good"
                onValueChange={(value: "good" | "fair" | "needs_repair") =>
                  handleChecklistChange(item.id, value)
                }
                className="col-span-1 sm:col-span-2 flex items-center justify-between"
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="good" id={`${item.id}-good`} />
                  <Label htmlFor={`${item.id}-good`}>Good</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="fair" id={`${item.id}-fair`} />
                  <Label htmlFor={`${item.id}-fair`}>Fair</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem
                    value="needs_repair"
                    id={`${item.id}-repair`}
                  />
                  <Label htmlFor={`${item.id}-repair`}>Repair</Label>
                </div>
              </RadioGroup>
            </div>
          ))}
        </CardContent>
      </Card>

      <div className="space-y-2">
        <Label htmlFor="notes" className="text-base">
          Mechanic's Notes
        </Label>
        <Textarea
          id="notes"
          placeholder="e.g., Front-left tire needs immediate replacement..."
          value={reportData.notes}
          onChange={(e) =>
            setReportData({ ...reportData, notes: e.target.value })
          }
          className="h-24"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="photos" className="text-base">
            Upload Photos
          </Label>
          <Input
            id="photos"
            type="file"
            multiple
            onChange={(e) =>
              setReportData({ ...reportData, photos: e.target.files })
            }
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="earnings" className="text-base">
            Job Earnings (PKR)
          </Label>
          <Input
            id="earnings"
            type="number"
            placeholder="e.g., 2500"
            required
            value={reportData.earnings === 0 ? "" : reportData.earnings}
            onChange={(e) =>
              setReportData({ ...reportData, earnings: Number(e.target.value) })
            }
          />
        </div>
      </div>

      <Button
        type="submit"
        className="w-full text-lg py-6 bg-purple-600 hover:bg-purple-700 text-white"
      >
        Submit Inspection Report
      </Button>
    </form>
  );
}

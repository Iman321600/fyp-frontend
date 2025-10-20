"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { DollarSign, Wallet, Calendar, Download, Banknote } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogTrigger,
} from "@/components/ui/dialog";
import { format, isSameMonth, getMonth } from "date-fns";
import { EarningsChart } from "./EarningsChart"; // Naya chart import kiya

interface Job {
  id: string;
  car: string;
  time: string;
  payment?: number;
  start?: Date;
}

interface EarningsTabProps {
  completedJobs: Job[];
}

export function EarningsTab({ completedJobs }: EarningsTabProps) {
  const [isWithdrawDialogOpen, setIsWithdrawDialogOpen] = useState(false);
  const currentDate = new Date();

  // Calculations
  const totalEarnings = completedJobs.reduce(
    (sum, job) => sum + (job.payment || 0),
    0
  );
  const thisMonthEarnings = completedJobs
    .filter((job) => job.start && isSameMonth(job.start, currentDate))
    .reduce((sum, job) => sum + (job.payment || 0), 0);
  const availableForPayout = totalEarnings * 0.8;

  // --- NAYA LOGIC: Chart ke liye data tayar karna ---
  const monthlyEarnings = completedJobs.reduce((acc, job) => {
    if (job.start && job.payment) {
      const monthName = format(job.start, "MMM"); // e.g., "Oct"
      acc[monthName] = (acc[monthName] || 0) + job.payment;
    }
    return acc;
  }, {} as Record<string, number>);

  const chartData = Object.keys(monthlyEarnings).map((monthName) => ({
    name: monthName,
    total: monthlyEarnings[monthName],
  }));

  const handleExportCSV = () => {
    /* ... same as before ... */
  };

  const handleWithdrawConfirm = () => {
    console.log("Withdrawal confirmed!");
    setIsWithdrawDialogOpen(false);
    // Yahan API call hogi backend ko request bhejne ke liye
    alert("Your withdrawal request has been successfully submitted!");
  };

  return (
    <div className="space-y-6">
      {/* Stat Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        {/* ... Stat cards waisy he rahenge ... */}
      </div>

      {/* --- NAYA SECTION: Earnings Chart --- */}
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle>Monthly Earnings Overview</CardTitle>
          <CardDescription>
            Visual representation of your earnings over the past months.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <EarningsChart data={chartData} />
        </CardContent>
      </Card>

      {/* Earnings History Table */}
      <Card className="shadow-lg">
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Earnings History</CardTitle>
            <CardDescription>
              A detailed log of your completed jobs.
            </CardDescription>
          </div>
          <Dialog>
            <DialogTrigger asChild>
              <Button>
                <Wallet className="mr-2 h-4 w-4" />
                Request Payout
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Confirm Withdrawal Request</DialogTitle>
                <DialogDescription>
                  Review the details below before confirming your payout
                  request.
                </DialogDescription>
              </DialogHeader>
              <div className="my-6 space-y-4">
                <div className="flex justify-between items-center rounded-lg border p-4">
                  <span className="text-muted-foreground">Total Earnings</span>
                  <span className="font-bold">
                    PKR {totalEarnings.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between items-center rounded-lg border p-4">
                  <span className="text-muted-foreground">
                    Platform Fee (20%)
                  </span>
                  <span className="font-bold text-red-500">
                    - PKR {(totalEarnings * 0.2).toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between items-center rounded-lg border bg-green-50 border-green-200 p-4">
                  <span className="font-bold text-green-700">
                    Amount to be Withdrawn
                  </span>
                  <span className="text-xl font-bold text-green-700">
                    PKR {availableForPayout.toLocaleString()}
                  </span>
                </div>
              </div>
              <DialogFooter>
                <Button
                  variant="outline"
                  onClick={() => setIsWithdrawDialogOpen(false)}
                >
                  Cancel
                </Button>
                <Button onClick={handleWithdrawConfirm}>
                  <Banknote className="mr-2 h-4 w-4" />
                  Confirm & Withdraw
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </CardHeader>
        <CardContent>
          <Table>
            {/* ... Table ka poora structure waisa he rahega ... */}
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}

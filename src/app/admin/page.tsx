import {
  Users,
  Car,
  Wrench,
  DollarSign,
  Activity,
  ListChecks,
  UserCheck,
  ShieldAlert,
} from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { StatCard } from "./components/StatCard";
import { OverviewChart } from "./components/OverviewChart";
import { UsersTable } from "./components/UsersTable";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";

export default function AdminDashboardPage() {
  return (
    <div className="min-h-screen bg-gray-50/50 p-4 sm:p-8">
      <div className="container mx-auto">
        <div className="mb-6">
          <h1 className="text-3xl font-bold tracking-tight">Admin Dashboard</h1>
          <p className="text-muted-foreground">Welcome back, Admin!</p>
        </div>

        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="grid w-full grid-cols-2 md:grid-cols-5 mb-6">
            <TabsTrigger value="overview">
              <Activity className="w-4 h-4 mr-2" /> Overview
            </TabsTrigger>
            <TabsTrigger value="users">
              <Users className="w-4 h-4 mr-2" /> Users
            </TabsTrigger>
            <TabsTrigger value="mechanics">
              <Wrench className="w-4 h-4 mr-2" /> Mechanics
            </TabsTrigger>
            <TabsTrigger value="listings">
              <ListChecks className="w-4 h-4 mr-2" /> Listings
            </TabsTrigger>
            <TabsTrigger value="alerts">
              <ShieldAlert className="w-4 h-4 mr-2" /> Alerts
            </TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <StatCard
                title="Total Revenue"
                value="PKR 452,310"
                icon={DollarSign}
                description="+20.1% from last month"
              />
              <StatCard
                title="Total Users"
                value="+2,350"
                icon={Users}
                description="+180.1% from last month"
              />
              <StatCard
                title="Active Listings"
                value="+573"
                icon={Car}
                description="+19% from last month"
              />
              <StatCard
                title="Verified Mechanics"
                value="+32"
                icon={UserCheck}
                description="+5 since last month"
              />
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <OverviewChart />
              <Card className="col-span-1">
                <CardHeader>
                  <CardTitle>Recent Activity</CardTitle>
                  <CardDescription>
                    A log of recent platform activities.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {/* Yahan aap recent activities ki list show kar sakte hain */}
                  <p className="text-sm">
                    User 'Ali Hassan' listed a 'Honda Civic'.
                  </p>
                  <p className="text-sm mt-2">
                    Mechanic 'Muneer Khan' application received.
                  </p>
                  <p className="text-sm mt-2">
                    Listing 'Toyota Prado' was approved.
                  </p>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Users Tab */}
          <TabsContent value="users">
            <UsersTable />
          </TabsContent>

          {/* Mechanics Tab */}
          <TabsContent value="mechanics">
            <Card>
              <CardHeader>
                <CardTitle>Mechanic Management</CardTitle>
                <CardDescription>
                  Approve, view, or block mechanics.
                </CardDescription>
              </CardHeader>
              <CardContent>
                {/* Yahan mechanics ka table aayega, bilkul UsersTable jesa */}
                <p>Mechanics table will be here.</p>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Listings Tab */}
          <TabsContent value="listings">
            <Card>
              <CardHeader>
                <CardTitle>Listings Management</CardTitle>
                <CardDescription>
                  Approve, reject, or feature car listings.
                </CardDescription>
              </CardHeader>
              <CardContent>
                {/* Yahan car listings ka table aayega */}
                <p>Car listings table will be here.</p>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Alerts Tab */}
          <TabsContent value="alerts">
            <Card>
              <CardHeader>
                <CardTitle>Fraud & System Alerts</CardTitle>
                <CardDescription>
                  Review duplicate listings or suspicious activities.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p>Alerts section will be here.</p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

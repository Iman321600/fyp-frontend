import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const users = [
  {
    name: "Luqman",
    email: "luqman@example.com",
    role: "Seller",
    status: "Approved",
  },
  {
    name: "Ali Hassan",
    email: "ali.h@example.com",
    role: "Buyer",
    status: "Approved",
  },
  {
    name: "Muneer Khan",
    email: "muneer.k@example.com",
    role: "Mechanic",
    status: "Pending",
  },
  {
    name: "Fatima",
    email: "fatima.k@example.com",
    role: "Seller",
    status: "Blocked",
  },
];

export function UsersTable() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>User Management</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>User</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {users.map((user) => (
              <TableRow key={user.email}>
                <TableCell>
                  <div className="font-medium">{user.name}</div>
                  <div className="text-sm text-muted-foreground">
                    {user.email}
                  </div>
                </TableCell>
                <TableCell>{user.role}</TableCell>
                <TableCell>
                  <Badge
                    variant={
                      user.status === "Approved"
                        ? "default"
                        : user.status === "Pending"
                        ? "secondary"
                        : "destructive"
                    }
                    className={user.status === "Approved" ? "bg-green-500" : ""}
                  >
                    {user.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right space-x-2">
                  <Button variant="outline" size="sm">
                    Manage
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}

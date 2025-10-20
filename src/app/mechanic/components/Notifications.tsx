"use client";

import { Bell, Car } from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export interface Notification {
  id: string;
  type: "new_request";
  title: string;
  description: string;
  avatar: string;
  read: boolean;
}

interface NotificationsProps {
  notifications: Notification[];
  setNotifications: React.Dispatch<React.SetStateAction<Notification[]>>;
}

export function Notifications({
  notifications,
  setNotifications,
}: NotificationsProps) {
  const unreadCount = notifications.filter((n) => !n.read).length;

  const markAsRead = (id: string) => {
    setNotifications(
      notifications.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="icon" className="relative">
          <Bell className="h-5 w-5" />
          {unreadCount > 0 && (
            <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-xs text-white">
              {unreadCount}
            </span>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80" align="end">
        <div className="p-2">
          <h3 className="text-lg font-medium">Notifications</h3>
        </div>
        <div className="mt-2 space-y-2 max-h-80 overflow-y-auto">
          {notifications.length > 0 ? (
            notifications.map((notification) => (
              <div
                key={notification.id}
                className={`flex items-start gap-3 rounded-lg p-3 transition-colors hover:bg-gray-100 cursor-pointer ${
                  !notification.read ? "bg-blue-50" : ""
                }`}
                onClick={() => markAsRead(notification.id)}
              >
                <Avatar className="h-9 w-9">
                  <AvatarImage src={notification.avatar} />
                  <AvatarFallback>
                    <Car />
                  </AvatarFallback>
                </Avatar>
                <div className="grid gap-1">
                  <p className="font-semibold text-sm">{notification.title}</p>
                  <p className="text-xs text-gray-500">
                    {notification.description}
                  </p>
                </div>
              </div>
            ))
          ) : (
            <p className="p-4 text-center text-sm text-gray-500">
              No new notifications.
            </p>
          )}
        </div>
      </PopoverContent>
    </Popover>
  );
}

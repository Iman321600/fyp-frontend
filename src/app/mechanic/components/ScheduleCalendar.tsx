"use client";

import {
  Calendar,
  dateFnsLocalizer,
  EventProps,
  SlotInfo,
  ToolbarProps,
} from "react-big-calendar";
import { format, parse, startOfWeek, getDay } from "date-fns";
import { enUS } from "date-fns/locale";
import {
  Clock,
  Car,
  ChevronLeft,
  ChevronRight,
  User,
  MapPin,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const locales = { "en-US": enUS };
const localizer = dateFnsLocalizer({
  format,
  parse,
  startOfWeek,
  getDay,
  locales,
});

export interface CalendarEvent {
  title: string;
  start: Date;
  end: Date;
  resource: any;
}

const CustomToolbar = <TEvent extends object>(
  toolbar: ToolbarProps<TEvent>
) => {
  return (
    <div className="mb-4 flex flex-col sm:flex-row items-center justify-between">
      <div className="flex items-center space-x-2">
        <Button
          variant="outline"
          size="icon"
          onClick={() => toolbar.onNavigate("PREV")}
        >
          <ChevronLeft className="h-4 w-4" />
        </Button>
        <Button variant="outline" onClick={() => toolbar.onNavigate("TODAY")}>
          Today
        </Button>
        <Button
          variant="outline"
          size="icon"
          onClick={() => toolbar.onNavigate("NEXT")}
        >
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
      <div className="text-xl sm:text-2xl font-bold text-gray-700 my-3 sm:my-0">
        {toolbar.label}
      </div>
      <div className="flex items-center space-x-2">
        <Button
          variant={toolbar.view === "month" ? "default" : "outline"}
          onClick={() => toolbar.onView("month")}
        >
          Month
        </Button>
        <Button
          variant={toolbar.view === "week" ? "default" : "outline"}
          onClick={() => toolbar.onView("week")}
        >
          Week
        </Button>
      </div>
    </div>
  );
};

const CustomEvent = ({ event }: EventProps<CalendarEvent>) => (
  <TooltipProvider>
    <Tooltip>
      <TooltipTrigger asChild>
        <div className="p-1 text-white cursor-pointer">
          <div className="font-bold text-xs flex items-center">
            <Car size={12} className="mr-1" /> {event.title}
          </div>
          <div className="text-xs flex items-center mt-1">
            <Clock size={12} className="mr-1" />
            {format(event.start, "p")}
          </div>
        </div>
      </TooltipTrigger>
      <TooltipContent className="bg-white text-black border shadow-lg rounded-lg p-3">
        <div className="font-bold">{event.resource.car}</div>
        <div className="text-sm text-gray-600 mt-2">
          <div className="flex items-center">
            <User size={14} className="mr-2 text-gray-400" />{" "}
            {event.resource.customer.name}
          </div>
          <div className="flex items-center mt-1">
            <MapPin size={14} className="mr-2 text-gray-400" />{" "}
            {event.resource.location}
          </div>
        </div>
      </TooltipContent>
    </Tooltip>
  </TooltipProvider>
);

interface ScheduleCalendarProps {
  events: CalendarEvent[];
  onSelectDate: (date: Date) => void;
  onSelectEvent: (event: CalendarEvent) => void;
  date: Date;
  onNavigate: (newDate: Date) => void;
}

export function ScheduleCalendar({
  events,
  onSelectDate,
  onSelectEvent,
  date,
  onNavigate,
}: ScheduleCalendarProps) {
  const handleSelectSlot = (slotInfo: SlotInfo) => {
    onSelectDate(slotInfo.start);
  };

  return (
    <div className="h-[650px] bg-white p-4 rounded-xl shadow-md border">
      <Calendar
        localizer={localizer}
        events={events}
        startAccessor="start"
        endAccessor="end"
        defaultView="month"
        views={["month", "week"]}
        selectable
        onSelectSlot={handleSelectSlot}
        onSelectEvent={onSelectEvent}
        date={date}
        onNavigate={onNavigate}
        components={{
          toolbar: CustomToolbar,
          event: CustomEvent,
        }}
        eventPropGetter={(event) => {
          const isPast = event.end < new Date();
          return {
            className: isPast
              ? "bg-gray-400 hover:bg-gray-500 border-0 rounded-md"
              : "bg-purple-500 hover:bg-purple-600 border-0 rounded-md",
          };
        }}
        dayPropGetter={(date) => {
          const isToday =
            format(date, "yyyy-MM-dd") === format(new Date(), "yyyy-MM-dd");
          return {
            className: isToday ? "bg-purple-50" : "",
          };
        }}
      />
    </div>
  );
}

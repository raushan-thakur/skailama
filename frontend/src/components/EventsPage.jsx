import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { TIMEZONES } from "../utils/timezones";
import EventCard from "../pages/EventCard";
// import EditEventModal from "./EditEventModal";
// import UpdateLogsModal from "./UpdateLogsModal";
import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import timezone from "dayjs/plugin/timezone";
import { selectEvents, setEvents } from "../store/eventsSlice";
import { selectCurrentProfile } from "../store/profilesSlice";
import { getEvents } from "../api/api";
import TimezoneSelect from "../pages/TimezoneSelect";
import UpdateEvent from "./CreateOrUpdateEvent";
import UpdatedLogs from "../pages/UpdatedLogs";

dayjs.extend(utc);
dayjs.extend(timezone);

const EventsPage = () => {
  const dispatch = useDispatch();
  const events = useSelector(selectEvents);
  const currentProfile = useSelector(selectCurrentProfile);

  const [selectedTimezone, setSelectedTimezone] = useState("Asia/Kolkata");
  const [editingEvent, setEditingEvent] = useState(null);
  const [viewingLogs, setViewingLogs] = useState(null);


  const fetchEvents = async () => {
    const events = await getEvents();
    dispatch(setEvents(events));
  };

  useEffect(() => {
    if (currentProfile?._id) {
      fetchEvents();
    }
  }, [currentProfile]);


  const filteredEvents = currentProfile
    ? events.filter((ev) =>
      ev.profiles.some((p) => p._id.toString() === currentProfile._id.toString())
    )
    : [];
  return (
    <div >
      <h2 className="text-lg font-semibold mb-5">Events</h2>

      {/* Timezone Selector */}
      <div className="mb-5">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          View in Timezone
        </label>
        <TimezoneSelect
          timezone={selectedTimezone}
          setTimezone={setSelectedTimezone}
        />
      </div>

      {/* Events List */}
      <div className="flex flex-col gap-4 max-h-[310px] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-100">
        {filteredEvents?.length === 0 ? (
          <div className="text-center text-gray-500 py-16 text-sm">
            No events found
          </div>
        ) : (
          filteredEvents.map((event) => (
            <EventCard
              key={event._id}
              event={event}
              timezone={selectedTimezone}
              onEdit={() => setEditingEvent(event)}
              onViewLogs={() => setViewingLogs(event)}
            />
          ))
        )}
      </div>

      {/* Inline or Modal-style Update Event */}
      {editingEvent && (
        <div className="fixed inset-0 bg-opacity-30 flex justify-center items-center z-50">
          <div className="bg-white rounded-xl shadow-xl p-6 w-[480px]">
            <UpdateEvent
              existingEvent={editingEvent}   
              onClose={() => {
                setEditingEvent(null);
                fetchEvents(); 
              }}
            />
          </div>
        </div>
      )}

      {/* View Logs Modal */}
      {viewingLogs && (
        <UpdatedLogs
          event={viewingLogs}
          timezone={selectedTimezone}
          onClose={() => setViewingLogs(null)}
        />
      )}
    </div>
  );
}

export default EventsPage;
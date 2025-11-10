import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import timezone from "dayjs/plugin/timezone";

dayjs.extend(utc);
dayjs.extend(timezone);

const EventCard = ({ event, timezone: viewTimezone, onEdit, onViewLogs }) => {
  const formatDateTime = (date) => dayjs(date).tz(viewTimezone).format("MMM D, YYYY");
  const formatTime = (date) => dayjs(date).tz(viewTimezone).format("h:mm A");
  const formatFullDateTime = (date) =>
    dayjs(date).tz(viewTimezone).format("MMM D, YYYY [at] hh:mm A");

  return (
    <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 transition-shadow duration-200 hover:shadow-md">
      {/* Header */}
      <div className="mb-4 flex items-center gap-2 text-violet-500">

        👨‍💼
        <span className="text-sm font-medium">
          {event.profiles.map((p) => p.name).join(", ")}
        </span>
      </div>

      {/* Dates */}
      <div className="flex flex-col gap-3 mb-4">
        {/* Start Date */}
        <div className="flex items-start gap-2">

          🗓️
          <div>
            <div className="text-sm text-gray-600">
              Start: {formatDateTime(event.startAtUTC)}
            </div>
            <div className="text-xs text-gray-400 mt-0.5">
              🕓 {formatTime(event.startAtUTC)}
            </div>
          </div>
        </div>

        {/* End Date */}
        <div className="flex items-start gap-2">
          🗓️
          <div>
            <div className="text-sm text-gray-600">
              End: {formatDateTime(event.endAtUTC)}
            </div>
            <div className="text-xs text-gray-400 mt-0.5">
              🕓 {formatTime(event.endAtUTC)}
            </div>
          </div>
        </div>
      </div>

      {/* Meta Info */}
      <div className="pt-4 border-t border-gray-200 mb-4 flex flex-col gap-1.5 text-xs">
        <div className="flex items-center gap-1.5">
          <span className="text-gray-400">Created:</span>
          <span className="text-gray-600">
            {formatFullDateTime(event.createdAt)}
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="text-gray-400">Updated:</span>
          <span className="text-gray-600">
            {formatFullDateTime(event.updatedAt)}
          </span>
        </div>
      </div>

      {/* Actions */}
      <div className="grid grid-cols-2 gap-2">
        <button
          onClick={onEdit}
          className="flex items-center justify-center gap-2 text-gray-600 border border-gray-300 rounded-md px-3 py-2 bg-white text-sm hover:bg-gray-100 transition"
        >

          📝
          Edit
        </button>

        <button
          onClick={onViewLogs}
          className="flex items-center justify-center gap-2 text-gray-600 border border-gray-300 rounded-md px-3 py-2 bg-white text-sm hover:bg-gray-100 transition"
        >
          🗒️
          View Logs
        </button>
      </div>
    </div>
  );
}

export default EventCard;
import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import timezone from "dayjs/plugin/timezone";
import { TIMEZONES } from "../utils/timezones";
import { useMemo } from "react";

dayjs.extend(utc);
dayjs.extend(timezone);

const UpdatedLogs = ({ event, timezone: viewTimezone, onClose }) => {
  const tzList = useMemo(() => TIMEZONES, []);
  const selectedLabel = (value) => {
    const tz = tzList.find((t) => t.value === value);
    return tz ? tz.label : value;
  };

  const formatDateTime = (date) =>
    dayjs(date).tz(viewTimezone).format("MMM DD, YYYY [at] hh:mm A");

  const getLabel = (field) => {
    const labels = {
      profiles: "Profiles",
      timezone: "Timezone",
      startAtUTC: "Start date/time",
      endAtUTC: "End date/time",
    };
    return labels[field] || field;
  };

  const hasLogs = event.updateLogs && event.updateLogs.length > 0;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/40 flex justify-center items-center backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className="bg-white w-full max-w-[600px] rounded-2xl shadow-xl relative overflow-hidden animate-fadeIn"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex justify-between items-center border-b px-6 py-4">
          <h2 className="text-lg font-semibold text-gray-800">
            Event Update History
          </h2>
          <button
            className="text-gray-400 hover:text-gray-600 transition"
            onClick={onClose}
          >   ✕
          </button>
        </div>

        {/* Content */}
        <div className="p-6 max-h-[500px] overflow-y-auto">
          {!hasLogs ? (
            <div className="text-center text-gray-400 text-sm py-20">
              No update history yet
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {event.updateLogs.map((log, index) => (
                <div
                  key={index}
                  className="bg-gray-50 border border-gray-200 rounded-lg p-4"
                >
                  {/* Timestamp */}
                  <div className="flex items-center gap-2 text-xs text-gray-500 mb-2">
                    <span>🕓</span>
                    {formatDateTime(log.updatedAt)}
                  </div>

                  {/* Change Info */}
                  <div className="text-sm text-gray-800">
                    {log.field === "profiles" ? (
                      <span>
                        <span className="">
                          {getLabel(log.field)}
                        </span>{" "}
                        changed to:{" "}
                        <span className="text-gray-900">
                          {Array.isArray(log.newValue)
                            ? log.newValue.map((v) => v.name || v).join(", ")
                            : log.newValue}
                        </span>

                      </span>
                    ) : (
                      <span>
                        <span className="">
                          {getLabel(log.field)}
                        </span>{" "}
                        updated
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UpdatedLogs;

import React, { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import Profile from "../pages/Profile";
import TimezoneSelect from "../pages/TimezoneSelect";
import StartDate from "../pages/StartDate";
import { toast } from "react-toastify";
import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import timezonePlugin from "dayjs/plugin/timezone";
import { createEvent, updateEvent, getEvents } from "../api/api";
import { setEvents } from "../store/eventsSlice";

dayjs.extend(utc);
dayjs.extend(timezonePlugin);

const CreateOrUpdateEvent = ({ existingEvent = null, onClose }) => {
    const dispatch = useDispatch();

    const [selectedProfiles, setSelectedProfiles] = useState([]);
    const [timezone, setTimezone] = useState("Asia/Kolkata");
    const [startDate, setStartDate] = useState(new Date());
    const [endDate, setEndDate] = useState(new Date(Date.now() + 60 * 60 * 1000));
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (existingEvent) {
            setSelectedProfiles(existingEvent.profiles || []);
            setTimezone(existingEvent.timezone || "Asia/Kolkata");
            setStartDate(dayjs(existingEvent.startAtUTC).toDate());
            setEndDate(dayjs(existingEvent.endAtUTC).toDate());
        }
    }, [existingEvent]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (selectedProfiles.length === 0) {
            toast.warn('Please select at least one profile');
            return;
        }

        if (!timezone) {
            toast.warn("Please select a timezone");
            return;
        }

        if (!startDate || !endDate) {
            toast.warn("Please select start and end dates");
            return;
        }

        const startDT = dayjs(startDate).tz(timezone, true); 
        const endDT = dayjs(endDate).tz(timezone, true);


        if (!endDT.isAfter(startDT)) {
            toast.warn("End must be after start");
            return;
        }

        const eventData = {
            profiles: selectedProfiles.map((p) => p._id),
            timezone,
            startDate: startDT.utc().toISOString(), 
            endDate: endDT.utc().toISOString(),
        };

        try {
            setLoading(true);

            if (existingEvent) {
                await updateEvent(existingEvent._id, eventData);
                toast.success("Event updated successfully!");
            } else {
                await createEvent(eventData);
                toast.success("Event created successfully!");
            }

            const eventsData = await getEvents();
            dispatch(setEvents(eventsData));

            if (!existingEvent) {
                setSelectedProfiles([]);
                setTimezone("Asia/Kolkata");
                setStartDate(new Date());
                setEndDate(new Date(Date.now() + 60 * 60 * 1000));
            }

            if (onClose) onClose();
        } catch (error) {
            console.error("❌ Error saving event:", error);
            toast.error("Failed to save event");
        } finally {
            setLoading(false);
        }
    };

    const formContent = (
        <form onSubmit={handleSubmit} className="space-y-4">
            <h2 className="text-xl font-semibold mb-6 text-center">
                {existingEvent ? "Update Event" : "Create Event"}
            </h2>

            {/* Profiles */}
            <Profile
                selectedProfiles={selectedProfiles}
                setSelectedProfiles={setSelectedProfiles}
            />
            <div className="text-sm text-gray-700">
                {selectedProfiles.length > 0
                    ? `Selected: ${selectedProfiles.map((p) => p.name).join(", ")}`
                    : "No profiles selected"}
            </div>

            {/* Timezone */}
            <TimezoneSelect timezone={timezone} setTimezone={setTimezone} />
            <div className="text-sm text-gray-700">
                Selected timezone: {timezone}
            </div>

            {/* Dates */}
            <StartDate
                date={startDate}
                setDate={setStartDate}
                label="Start Date & Time"
            />
            <StartDate
                date={endDate}
                setDate={setEndDate}
                label="End Date & Time"
            />

            {/* Submit Button */}
            <button
                type="submit"
                disabled={loading}
                className={`w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg border border-violet-600 text-white transition 
        ${loading
                        ? "bg-violet-400 cursor-not-allowed"
                        : "bg-violet-600 hover:bg-violet-500"
                    }`}
            >
                {loading
                    ? "⏳ Saving..."
                    : existingEvent
                        ? "🔁 Update Event"
                        : "➕ Create Event"}
            </button>
        </form>
    );

    if (!existingEvent) {
        return <div>{formContent}</div>;
    }

    return (
        <div className="fixed inset-0 z-50 bg-black/40 flex justify-center items-center backdrop-blur-sm p-4">
            <div className="bg-white rounded-2xl shadow-xl p-6 w-[480px] relative animate-fadeIn border border-gray-200">
                <button
                    type="button"
                    onClick={onClose}
                    className="absolute top-3 right-3 text-gray-500 hover:text-gray-700 text-xl font-bold"
                >
                    ✕
                </button>

                {formContent}
            </div>
        </div>
    );
};

export default CreateOrUpdateEvent;

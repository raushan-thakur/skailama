import React, { useEffect, useState } from "react";
import CreateEvent from "./CreateOrUpdateEvent";
import EventsPage from "./EventsPage";
import { selectCurrentProfile, selectProfiles, setProfiles } from '../store/profilesSlice';
import { getProfiles } from "../api/api";
import { useDispatch, useSelector } from "react-redux";
import Header from "./Header";

const EventManagement = () => {
    const dispatch = useDispatch();

    const fetchProfiles = async () => {
        try {
            const profilesData = await getProfiles()
            dispatch(setProfiles(profilesData))
        } catch (error) {
            console.error('Error fetching profiles:', error)
        }
    }

    useEffect(() => {
        fetchProfiles()
    }, [])

    return (
        <div className="p-8 bg-gray-100 min-h-screen">
            <Header />
            <div className="grid md:grid-cols-2 gap-6">
                {/* Left Column - Create Event */}
                <div className="bg-white rounded-2xl shadow p-6">
                    <CreateEvent />
                </div>

                {/* Right Column - Event List */}
                <div className="bg-white rounded-2xl shadow p-6">
                    <EventsPage />
                </div>

            </div>
        </div>
    );
}


export default EventManagement
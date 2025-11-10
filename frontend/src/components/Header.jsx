import React, { useState } from 'react'
import Profile from '../pages/Profile'
import { Select } from 'antd';
import SelectProfile from '../pages/SelectProfile';
import { setEvents } from '../store/eventsSlice';
import { getEvents } from '../api/api';

const Header = () => {


    return (
        <div className='flex justify-between items-center'>
            <div>
                <h1 className="text-3xl font-bold mb-1">Event Management</h1>
                <p className="text-gray-500 mb-6">
                    Create and manage events across multiple timezones
                </p>
            </div>
            <div className="flex justify-between">
                <SelectProfile />
            </div>

        </div>
    )
}

export default Header
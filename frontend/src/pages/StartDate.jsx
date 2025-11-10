import React from 'react'
import { DatePicker } from 'antd'
import dayjs from 'dayjs'

const StartDate = ({ date, setDate = () => { }, label = 'Start Date & Time' }) => {
    const handleChange = (val) => {
        setDate(val ? val.toDate() : null)
    }

    return (
        <div className="mb-4 relative ">
            <label className="block text-sm font-medium mb-1">{label}</label>
            <fieldset>
                <DatePicker
                    className="w-full border border-gray-300 rounded-md p-4 cursor-pointer flex justify-between items-center bg-gray-100"
                    format="DD/MM/YYYY hh:mm A"
                    value={date ? dayjs(date) : null}
                    onChange={handleChange}
                    showTime={{ use12Hours: true }}
                />
            </fieldset>
        </div>
    )
}

export default StartDate
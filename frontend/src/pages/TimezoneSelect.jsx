import React, { useState, useMemo,useEffect, useRef } from 'react'
import { TIMEZONES } from '../utils/timezones'

const TimezoneSelect = ({ timezone, setTimezone }) => {
    const [showDropdown, setShowDropdown] = useState(false)
    const [searchTerm, setSearchTerm] = useState('')
    const ref = useRef()

    useEffect(() => {
        const onDoc = (e) => { if (ref.current && !ref.current.contains(e.target)) setShowDropdown(false) }
        document.addEventListener('click', onDoc)
        return () => document.removeEventListener('click', onDoc)
    }, [])


    const tzList = useMemo(() => TIMEZONES, [])

    const toggleDropdown = () => setShowDropdown((s) => !s)

    const filtered = tzList.filter((t) =>
        t.label.toLowerCase().includes(searchTerm.toLowerCase())
    )

    const handleSelect = (t) => {
        // console.log('Selected timezone:', t)
        setTimezone(t.value)
        setShowDropdown(false)
    }

    const selectedLabel = useMemo(() => {
        const found = tzList.find((t) => t.value === timezone)
        return found ? found.label : (typeof timezone === 'string' ? timezone : 'Select timezone')
    }, [tzList, timezone])

    return (
        <div className="mb-1 relative" ref={ref}>
            <label className="block text-sm font-medium mb-1">Timezone</label>
            <div
                onClick={toggleDropdown}
                className="w-full border border-gray-300 rounded-md p-2 cursor-pointer flex justify-between items-center bg-gray-100"
            >
                <div>{selectedLabel || 'Select timezone'}</div>
                <div>{showDropdown ? <span className="text-gray-500">▲</span> : <span className="text-gray-500">▼</span>}</div>
            </div>

            {showDropdown && (
                <div className="absolute z-10 w-1/2 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg p-2">
                    <input
                        type="text"
                        placeholder="Search timezone..."
                        className="w-full p-2 mb-2 border border-gray-300 rounded-md text-sm"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />

                    <div className="max-h-40 overflow-y-auto">
                        {filtered.map((t, idx) => (
                            <div
                                key={idx}
                                onClick={() => handleSelect(t)}
                                className={`p-2 cursor-pointer rounded-md ${timezone === t.value ? 'bg-purple-100' : 'hover:bg-gray-100'}`}>
                                {t.label}
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    )
}

export default TimezoneSelect

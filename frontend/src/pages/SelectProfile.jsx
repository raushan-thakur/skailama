import React, { useState, useEffect, useRef } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { setProfiles, selectProfiles, setCurrentProfile, selectCurrentProfile } from '../store/profilesSlice'
import { createProfile, getProfiles } from '../api/api'
import { toast } from "react-toastify";

const SelectProfile = () => {
    const dispatch = useDispatch()
    const fetchedProfiles = useSelector(selectProfiles) || []
    const selectedProfile = useSelector(selectCurrentProfile);
    const [open, setOpen] = useState(false)
    const [search, setSearch] = useState('')
    const [newName, setNewName] = useState('')
    const ref = useRef()
    
    useEffect(() => {
        const onDoc = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false) }
        document.addEventListener('click', onDoc)
        return () => document.removeEventListener('click', onDoc)
    }, [])

    const filtered = fetchedProfiles.filter(p => p.name.toLowerCase().includes(search.toLowerCase()))

    const handleSelect = (p) => {
        dispatch(setCurrentProfile(p));
        setOpen(false)
    }

    const handleAdd = async () => {
        const name = newName.trim()
        if (!name) return
        try {
            const profile = await createProfile(name)
            const profilesData = await getProfiles()
            dispatch(setProfiles(profilesData))
            setNewName('')
            setOpen(false)
            dispatch(setCurrentProfile(profile));
            toast.success('Profile created successfully');
        } catch (err) {
            console.error(err)
            toast.error('Failed to create profile');
        }
    }

    return (
        <div className="mb-1 relative" ref={ref}>
            <div
                onClick={() => setOpen(prev => !prev)}
                className="w-60 border border-gray-300 rounded-md p-2 cursor-pointer flex justify-between items-center bg-white"
            >
                <div className="truncate">{selectedProfile ? selectedProfile.name : 'Select profile'}</div>
                <div className="text-gray-500">{open ? '▲' : '▼'}</div>
            </div>

            {open && (
                <div className="absolute z-20 w-60 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg p-2">
                    <input
                        type="text"
                        placeholder="Search current profile..."
                        className="w-full p-2 mb-2 border border-gray-200 rounded text-sm"
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                    />

                    <div className="max-h-36 overflow-y-auto">
                        {filtered.map(p => (
                            <div
                                key={p._id}
                                onClick={() => handleSelect(p)}
                                className={`p-2 rounded-md flex justify-between items-center cursor-pointer ${selectedProfile && selectedProfile._id === p._id ? 'bg-violet-500 text-white' : 'hover:bg-gray-100'}`}
                            >
                                <div>{p.name}</div>
                                {selectedProfile && selectedProfile._id === p._id && (
                                    <div className="text-white">✓</div>
                                )}
                            </div>
                        ))}
                    </div>

                    <div className="mt-2 border-t pt-2 flex items-center gap-1">
                        <input
                            type="text"
                            placeholder="New profile name"
                            className="flex-1 p-2 border border-gray-300 rounded text-sm"
                            value={newName}
                            onChange={e => setNewName(e.target.value)}
                        />
                        <button onClick={handleAdd} className="bg-violet-500 text-white px-2 py-1 rounded">Add</button>
                    </div>
                </div>
            )}
        </div>
    )
}

export default SelectProfile

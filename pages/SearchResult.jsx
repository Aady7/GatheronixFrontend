import { useState } from 'react';
import useHotels from '../src/hooks/useHotels';
import NavBar from '../src/components/NavBar';
import FilterPanel from '../src/components/Filters/FilterPanel';
import HotelList from '../src/components/Hotels/HotelList';
import Pagination from '../src/components/Pagination/Pagination';

export default function SearchResult() {
    const { hotels, pagination, isLoading, updateFilters, handlePageChange, filters, page } = useHotels();
    const [sortBy, setSortBy] = useState('suggested');
    const [location, setLocation] = useState('Dubai, UAE');
    const [checkIn, setCheckIn] = useState('Fri, 26 Dec \'25');
    const [checkOut, setCheckOut] = useState('Mon, 29 Dec \'25');
    const [attendees, setAttendees] = useState(150);

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <NavBar />

            {/* Search Bar */}
            <div className="bg-linear-to-r from-orange-50 to-orange-100">
                <div className="max-w-7xl mx-auto px-6 py-6">
                    <div className="flex items-center gap-4 mb-4">
                        {/* Location */}
                        <div className="flex-1 bg-white rounded-lg px-4 py-3 flex items-center gap-2 shadow-sm">
                            <svg className="w-5 h-4 text-gray-500" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                            </svg>
                            <input
                                type="text"
                                value={location}
                                onChange={(e) => setLocation(e.target.value)}
                                className="flex-1 outline-none text-gray-900 text-[12px]"
                            />
                        </div>

                        {/* Check-in Date */}
                        <div className="flex-1 bg-white rounded-lg px-4 py-3 flex items-center gap-2 shadow-sm">
                            <svg className="w-5 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                            <input
                                type="text"
                                value={checkIn}
                                onChange={(e) => setCheckIn(e.target.value)}
                                className="flex-1 outline-none text-gray-900 text-[12px]"
                            />
                        </div>

                        {/* Check-out Date */}
                        <div className="flex-1 bg-white rounded-lg px-4 py-3 flex items-center gap-2 shadow-sm">
                            <svg className="w-5 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                            <input
                                type="text"
                                value={checkOut}
                                onChange={(e) => setCheckOut(e.target.value)}
                                className="flex-1 outline-none text-gray-900 text-[12px]"
                            />
                        </div>

                        {/* Attendees */}
                        <div className="flex-1 bg-white rounded-lg px-4 py-3 flex items-center gap-2 shadow-sm">
                            <svg className="w-5 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                            </svg>
                            <input
                                type="text"
                                value={`${attendees} Attendees`}
                                readOnly
                                className="flex-1 outline-none text-gray-900 text-[12px]"
                            />
                        </div>

                        {/* Modify Search Button */}
                        <button className="bg-orange-500 hover:bg-orange-600 text-white text-[12px] px-8 py-3 rounded-lg font-medium shadow-sm transition-colors">
                            Modify Search
                        </button>
                    </div>

                    {/* Meeting Requirements */}
                    <div className="flex items-center gap-2 text-[12px] flex-wrap">
                        <div className="flex items-center gap-2 bg-white px-3 py-2 rounded-full">
                            <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                            <span className="text-gray-700">Meeting Days: <strong>2</strong></span>
                        </div>
                        <div className="flex items-center gap-2 bg-white px-3 py-2 rounded-full">
                            <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                            </svg>
                            <span className="text-gray-700">Meeting Setup: <strong>Classroom, Boardroom</strong></span>
                        </div>
                        <div className="flex items-center gap-2 bg-white px-3 py-2 rounded-full">
                            <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                            </svg>
                            <span className="text-gray-700">A/V: <strong>Projector</strong></span>
                        </div>
                        <div className="flex items-center gap-2 bg-white px-3 py-2 rounded-full">
                            <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <span className="text-gray-700">Breakout Rooms: <strong>2</strong></span>
                        </div>
                        <div className="flex items-center gap-2 bg-white px-3 py-2 rounded-full">
                            <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                            </svg>
                            <span className="text-gray-700">Refreshments: <strong>AM-1, PM-2</strong></span>
                        </div>
                        <div className="flex items-center gap-2 bg-white px-3 py-2 rounded-full">
                            <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                            </svg>
                            <span className="text-gray-700">Meals: <strong>10 Breakfast, 5</strong></span>
                        </div>
                        <button className="text-orange-600 hover:text-orange-700 font-medium">
                            Edit Requirements
                        </button>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="max-w-7xl mx-auto px-6 py-6">
                <div className="grid grid-cols-12 gap-6">
                    {/* Left Sidebar - Filters */}
                    <div className="col-span-3">
                        <FilterPanel filters={filters} onChange={updateFilters} />
                    </div>

                    {/* Right Content - Hotels List */}
                    <div className="col-span-9">
                        {/* Header with count and sort */}
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-xl font-semibold text-gray-900">
                                {pagination.totalHotels || 0} Hotels in {location}
                            </h2>
                            <div className="flex items-center gap-2">
                                <span className="text-sm text-gray-600">Sort by:</span>
                                <select
                                    value={sortBy}
                                    onChange={(e) => setSortBy(e.target.value)}
                                    className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none text-sm bg-white"
                                >
                                    <option value="suggested">Suggested</option>
                                    <option value="price-low">Price: Low to High</option>
                                    <option value="price-high">Price: High to Low</option>
                                    <option value="rating">Rating</option>
                                </select>
                            </div>
                        </div>

                        {/* Hotels List */}
                        <HotelList hotels={hotels} loading={isLoading} />

                        {/* Pagination */}
                        {pagination.totalPages > 1 && (
                            <div className="mt-8">
                                <Pagination 
                                    page={page} 
                                    totalPages={pagination.totalPages} 
                                    onChange={handlePageChange} 
                                />
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
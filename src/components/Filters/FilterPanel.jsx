import { useState } from 'react';
import CityFilter from './CityFilter';
import PriceFilter from './PriceFilter';
import StarRating from './StarRating';
import Amenities from './Amenities';

export default function FilterPanel({ filters, onChange }) {
    const [minBudget, setMinBudget] = useState('');
    const [maxBudget, setMaxBudget] = useState('');

    const handleBudgetSubmit = () => {
        if (minBudget || maxBudget) {
            onChange({
                minPrice: minBudget ? parseInt(minBudget) : null,
                maxPrice: maxBudget ? parseInt(maxBudget) : null
            });
        }
    };

    return (
        <div className="bg-white rounded-[10px] shadow-sm border-[0.8px] border-gray-200 overflow-hidden w-[247px] h-[1048px] overflow-y-scroll [&::-webkit-scrollbar]:w-1.5 ">
            {/* Map Section */}
            <div className="p-4 border-b border-gray-200">
                <div className="bg-gray-100 rounded-lg h-32 flex items-center justify-center relative overflow-hidden">
                    {/* Simple map placeholder */}
                    <div className="absolute inset-0 bg-linear-to-br from-blue-100 to-green-100"></div>
                    <div className="relative z-10">
                        <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center text-white text-2xl shadow-lg">
                            📍
                        </div>
                    </div>
                </div>
                <button className="w-full mt-3 text-orange-600 font-normal text-[14px] tracking-[0] hover:text-orange-700">
                    Explore on Map
                </button>
            </div>

            {/* Search Filter */}
            <div className="p-4 border-b border-gray-200">
                <CityFilter onChange={onChange} />
            </div>

            {/* Price Range */}
            <div className="p-4 border-b border-gray-200">
                <h3 className="font-normal text-gray-900 mb-3 text-[14px] tracking-[0]">Price Range</h3>
                <PriceFilter onChange={onChange} />
            </div>

            {/* Your Budget */}
            <div className="p-4 border-b border-gray-200">
                <h3 className="font-normal text-gray-900 mb-3 text-[14px] tracking-[0]">Your budget</h3>
                <div className="flex items-center gap-2">
                    <input
                        type="number"
                        placeholder="Min"
                        value={minBudget}
                        onChange={(e) => setMinBudget(e.target.value)}
                        className="flex-1 w-[57px] h-[35px] px-1 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none text-[14px] tracking-[0] font-normal"
                    />
                    <span className="text-gray-500 text-[14px] tracking-[0] font-normal">to</span>
                    <input
                        type="number"

                        placeholder="Max"
                        value={maxBudget}
                        onChange={(e) => setMaxBudget(e.target.value)}
                        className="flex-1  w-[57px] h-[35px]  px-1 py-1 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none text-[14px] tracking-[0] font-normal"
                    />
                    <button
                        onClick={handleBudgetSubmit}
                        className="bg-orange-500 text-white p-2 rounded-lg hover:bg-orange-600 transition-colors"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                        </svg>
                    </button>
                </div>
            </div>

            {/* Star Rating */}
            <StarRating onChange={onChange} />

            {/* Inclusions */}
            <div className="p-4 border-b border-gray-200">
                <h3 className="font-normal text-gray-900 mb-3 text-[14px] tracking-[0]">Inclusions</h3>
                <label className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 p-2 rounded">
                    <input
                        type="checkbox"
                        className="w-4 h-4 text-orange-500 rounded border-gray-300 focus:ring-orange-500"
                    />
                    <span className="text-[14px] tracking-[0] font-normal text-gray-700">Free cancellation</span>
                </label>
            </div>

            {/* Amenities */}
            <Amenities filters={filters} onChange={onChange} />
        </div>
    );
}
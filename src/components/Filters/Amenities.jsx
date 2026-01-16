import { useState } from 'react';

export default function Amenities({ filters, onChange }) {
    const [showMore, setShowMore] = useState(false);

    const basicAmenities = [
        'Air conditioning',
        'Accessibility features',
        'Balcony or patio',
        'Wifi',
    ];

    const additionalAmenities = [
        'Parking',
        'Pool',
        'Gym',
        'Restaurant',
        'Room service',
        'Pet friendly',
    ];

    const displayAmenities = showMore ? [...basicAmenities, ...additionalAmenities] : basicAmenities;

    return (
        <div className="p-4">
            <h3 className="font-normal text-gray-900 mb-3 text-[14px] tracking-[0]">Amenities</h3>
            <div className="space-y-2">
                {displayAmenities.map(amenity => (
                    <label key={amenity} className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 p-1 rounded">
                        <input
                            type="checkbox"
                            className="w-4 h-4 text-orange-500 rounded border-gray-300 focus:ring-orange-500"
                            onChange={(e) => {
                                const currentAmenities = filters.amenities || [];
                                if (e.target.checked) {
                                    onChange({ amenities: [...currentAmenities, amenity.toLowerCase()] });
                                } else {
                                    onChange({ amenities: currentAmenities.filter(a => a !== amenity.toLowerCase()) });
                                }
                            }}
                        />
                        <span className="text-[14px] tracking-[0] font-normal text-gray-700">{amenity}</span>
                    </label>
                ))}
            </div>
            {!showMore && (
                <button 
                    onClick={() => setShowMore(true)}
                    className="text-orange-600 text-[14px] tracking-[0] font-normal mt-2 hover:text-orange-700"
                >
                    See more
                </button>
            )}
        </div>
    );
}

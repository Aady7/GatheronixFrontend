import { useState } from 'react';

export default function StarRating({ onChange }) {
    const [showMore, setShowMore] = useState(false);

    const starRatings = [
        { value: 5, label: '5 Star' },
        { value: 4, label: '4 Star' },
        { value: 3, label: '3 Star' },
    ];

    const additionalRatings = [
        { value: 2, label: '2 Star' },
        { value: 1, label: '1 Star' },
    ];

    const displayRatings = showMore ? [...starRatings, ...additionalRatings] : starRatings;

    return (
        <div className="p-4 border-b border-gray-200">
            <h3 className="font-normal text-gray-900 mb-3 text-[14px] tracking-[0]">Star Rating</h3>
            <div className="space-y-2">
                {displayRatings.map(star => (
                    <label key={star.value} className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 p-1 rounded">
                        <input
                            type="checkbox"
                            className="w-4 h-4 text-orange-500 rounded border-gray-300 focus:ring-orange-500"
                            onChange={(e) => {
                                if (e.target.checked) {
                                    onChange({ rating: star.value });
                                } else {
                                    onChange({ rating: null });
                                }
                            }}
                        />
                        <span className="text-[14px] tracking-[0] font-normal text-gray-700">{star.label}</span>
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

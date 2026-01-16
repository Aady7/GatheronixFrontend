export default function HotelCard({ hotel }) {
    // Calculate discount percentage (if you have original price in your data)
    const hasDiscount = true; // Set to true if you have original price data
    const discountPercent = 27; // Calculate based on original vs current price
    const originalPrice = Math.round(hotel.price * 1.27); // Example calculation

    // Get top amenities to display (limit to 2-3 key amenities)
    const displayAmenities = hotel.amenities?.slice(0, 2) || [];

    return (
        <div className="bg-white rounded-[10px] shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden flex flex-row border-[0.8px] border-gray-200 h-[187px]">
            {/* Hotel Image */}
            <div className="w-[187px] h-full shrink-0">
                <img 
                    src={hotel.image} 
                    alt={hotel.name}
                    className="w-full h-full object-cover"
                />
            </div>

            {/* Hotel Details */}
            <div className="flex-1 p-4 flex flex-col">
                {/* Rating Badge and Hotel Name */}
                <div className="flex items-start gap-3 mb-1">
                    <div className="flex items-center gap-1 bg-teal-500 text-white px-2 py-1 rounded text-[12px] font-medium">
                        <span className="text-yellow-300">★</span>
                        <span>{hotel.reviewRating}/5</span>
                    </div>
                    <span className="text-gray-500 text-[12px]">
                        ({hotel.reviewCount >= 1000 
                            ? `${(hotel.reviewCount / 1000).toFixed(1)}K` 
                            : hotel.reviewCount} Reviews)
                    </span>
                </div>

                {/* Hotel Name */}
                <h3 className="text-[16px] font-semibold text-gray-900 mb-1">
                    {hotel.name}
                </h3>

                {/* Star Rating Label */}
                <div className="mb-2">
                    <span className="text-orange-500 text-[12px] font-medium">
                        {hotel.rating} Star Hotel
                    </span>
                </div>

                {/* Address */}
                <div className="flex items-start gap-2 mb-2">
                    <svg className="w-3 h-3 text-gray-600 mt-0.5 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                    </svg>
                    <p className="text-[12px] text-gray-600 flex-1 line-clamp-1">
                        {hotel.address}
                    </p>
                </div>

                {/* Amenities */}
                <div className="space-y-1 flex-1">
                    {displayAmenities.map((amenity, index) => (
                        <div key={index} className="flex items-center gap-2">
                            <svg className="w-3 h-3 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                            </svg>
                            <span className="text-[12px] text-gray-700 capitalize">
                                {amenity.replace(/-/g, ' ')}
                            </span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Price and Select Button */}
            <div className="w-[200px] p-4 flex flex-col items-end justify-between">
                <div className="text-right">
                    {/* Discount Badge */}
                    {hasDiscount && (
                        <span className="inline-block bg-green-100 text-green-700 text-[12px] font-semibold px-2 py-1 rounded mb-2">
                            {discountPercent}% OFF
                        </span>
                    )}
                    
                    {/* Original Price */}
                    <div className="flex items-center gap-1">
                    {hasDiscount && (
                        <div className="text-gray-400 line-through text-[12px] mb-1">
                            {hotel.currency} {originalPrice}
                        </div>
                    )}
                    
                    {/* Current Price */}
                    <div className="text-[20px] font-400 text-gray-900 mb-1">
                        {hotel.currency} {Math.round(hotel.price)}
                    </div>
                    </div>
                    
                    {/* Tax Info */}
                    <p className="text-[12px] text-gray-500 mb-3">
                        Includes taxes and fees
                    </p>
                </div>

                {/* Select Button */}
                <button className="w-22 h-[35px] bg-white border border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white font-semibold py-2 px-4 rounded-[25px] transition-colors duration-200 text-[12px]">
                    Select
                </button>
            </div>
        </div>
    );
}
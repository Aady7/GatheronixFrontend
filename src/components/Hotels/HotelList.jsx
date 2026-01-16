import HotelCard from './HotelCard';

export default function HotelList({ hotels, loading }) {
    if (loading) {
        return (
            <div className="flex items-center justify-center py-12">
                <div className="text-gray-500">Loading hotels...</div>
            </div>
        );
    }
    
    if (!hotels || hotels.length === 0) {
        return (
            <div className="flex items-center justify-center py-12">
                <div className="text-gray-500">No hotels found</div>
            </div>
        );
    }
    
    return (
        <div className="space-y-4">
            {hotels.map(hotel => (
                <HotelCard key={hotel.id} hotel={hotel} />
            ))}
        </div>
    );
}
export default function PriceFilter({ onChange, selectedRange }) {
    const ranges = [
        { min: 100,  max: 2000, label: '₹0 - ₹2000' },
        { min: 2001, max: 5000, label: '₹2001 - ₹5000' },
        { min: 5001, max: 8000, label: '₹5001 - ₹8000' },
        { min: 8001, max: 12000, label: '₹8001 - ₹12000' },
        { min: 12001, max: 1e6, label: '₹12001 +' }
    ];

    return (
        <div className="space-y-1">
            {ranges.map(r => (
                <label key={r.label} className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 p-1 rounded">
                    <input
                        type="checkbox"
                        className="w-3 h-3 text-orange-500 rounded border-gray-300 focus:ring-orange-500"
                        onChange={(e) => {
                            if (e.target.checked) {
                                onChange({ minPrice: r.min, maxPrice: r.max });
                            } else {
                                onChange({ minPrice: null, maxPrice: null });
                            }
                        }}
                    />
                    <span className="text-[14px] tracking-[0] font-normal text-gray-700">{r.label}</span>
                </label>
            ))}
        </div>
    );
}
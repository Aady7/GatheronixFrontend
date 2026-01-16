import axios from 'axios';
const baseUrl = 'http://localhost:3000/api/hotels';

export async function getHotels({filters, page, pageSize}){
    const params={};
    if(filters.city) params.city = filters.city;
    if(filters.minPrice) params.minPrice = filters.minPrice;
    if(filters.maxPrice) params.maxPrice = filters.maxPrice;
    if(filters.rating) params.rating = filters.rating;
    if(filters.amenities.length){
        params.amenities = filters.amenities.join(',');
    } 
    params.page = page;
    params.pageSize = pageSize;
    try{    
        const response = await axios.get(baseUrl, {params});
        return response.data;
    } catch (error) {
        console.error('Error fetching hotels:', error);
        throw error;
    }
}
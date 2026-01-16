import { useState, useEffect } from "react";
import { getHotels } from "../api/hotels.api";

const useHotels = () => {
  const [filters, setFilters] = useState({
    city: "",
    minPrice: null,
    maxPrice: null,
    rating: null,
    amenities: [],
  });
  const [page, setPage] = useState(1);
  const [pageSize] = useState(5);
  const [hotels, setHotels] = useState([]);
  const [pagination, setPagination] = useState({
    totalHotels: 0,
    totalPages: 0,
  });
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setIsLoading(true);
    getHotels({ filters, page, pageSize })
      .then((res) => {
        setHotels(res.data);
        setPagination(res.pagination);
      })
      .catch((err) => {
        console.error("Error fetching hotels:", err);
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, [filters, page, pageSize]);
  const updateFilters = (newFilters) => {
    setFilters((prevFilters) => ({ ...prevFilters, ...newFilters }));
    setPage(1);
  };

  const handlePageChange = (newPage) => {
    setPage(newPage);
  };

  return {
    hotels,
    pagination,
    isLoading,
    updateFilters,
    handlePageChange,
    filters,
    page,
    pageSize,
  };
};
export default useHotels;

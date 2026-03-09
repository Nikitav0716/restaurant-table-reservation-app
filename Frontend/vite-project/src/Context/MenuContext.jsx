import React, { createContext, useState, useEffect } from "react";
import axios from "axios";
import { API_ENDPOINTS } from "../api";
import { product as staticProducts } from "../assets/assets";

export const MenuContext = React.createContext();
const MenuContextProvider = ({ children }) => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchProducts = async () => {
        try {
            setLoading(true);
            const response = await axios.get(API_ENDPOINTS.PRODUCTS_LIST);
            
            if (response.data.success && response.data.products && response.data.products.length > 0) {
                setProducts(response.data.products);
                setError(null);
            } else {
                // Use static products as fallback when database is empty
                console.log("Database is empty, using static products");
                setProducts(staticProducts);
                setError(null);
            }
        } catch (err) {
            console.error("Error fetching products:", err);
            // Use static products as fallback when API fails
            console.log("API failed, using static products");
            setProducts(staticProducts);
            setError(null);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    return (
        <MenuContext.Provider value={{ products, setProducts, loading, error, refetch: fetchProducts }}>
            {children}
        </MenuContext.Provider>
    );
};
export default MenuContextProvider;

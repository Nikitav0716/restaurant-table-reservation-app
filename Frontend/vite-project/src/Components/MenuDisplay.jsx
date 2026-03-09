import React, { useContext, useState } from 'react';
import { MenuContext } from '../Context/MenuContext';
import { categoryItem } from '../assets/assets';

const MenuDisplay = () => {
    const [category, setCategory] = useState('All');
    const [hoveredId, setHoveredId] = useState(null);
    const { products, loading, error } = useContext(MenuContext);

    // Filter products by category
    const filteredProducts = products && products.length > 0 
        ? products.filter((p) => category === 'All' || p.categoryItem === category)
        : [];

    // Loading state
    if (loading) {
        return (
            <div className='px-4 py-12 max-w-7xl mx-auto'>
                <div className='text-center mb-10'>
                    <h1 className='text-4xl md:text-5xl font-bold text-white mb-3'>
                        Discover Our <span className='text-amber-500'>Menu</span>
                    </h1>
                    <p className='text-gray-400 text-lg'>Explore our delicious offerings crafted with love</p>
                </div>
                <div className='flex justify-center items-center py-20'>
                    <div className='animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-amber-500'></div>
                </div>
            </div>
        );
    }

    // Error state
    if (error) {
        return (
            <div className='px-4 py-12 max-w-7xl mx-auto'>
                <div className='text-center mb-10'>
                    <h1 className='text-4xl md:text-5xl font-bold text-white mb-3'>
                        Discover Our <span className='text-amber-500'>Menu</span>
                    </h1>
                    <p className='text-gray-400 text-lg'>Explore our delicious offerings crafted with love</p>
                </div>
                <div className='text-center py-20'>
                    <div className='inline-block p-6 rounded-full bg-red-500/20 mb-4'>
                        <svg className='w-16 h-16 text-red-500' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                            <path strokeLinecap='round' strokeLinejoin='round' strokeWidth='2' d='M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z' />
                        </svg>
                    </div>
                    <h3 className='text-xl font-semibold text-red-400 mb-2'>Connection Error</h3>
                    <p className='text-gray-500'>{error}</p>
                </div>
            </div>
        );
    }

    return (
        <div className='px-4 py-12 max-w-7xl mx-auto'>
            {/* Header */}
            <div className='text-center mb-10'>
                <h1 className='text-4xl md:text-5xl font-bold text-white mb-3'>
                    Discover Our <span className='text-amber-500'>Menu</span>
                </h1>
                <p className='text-gray-400 text-lg'>Explore our delicious offerings crafted with love</p>
            </div>

            {/* Category Selection - Interactive Pills */}
            <div className='flex flex-wrap gap-3 justify-center mb-8'>
                {categoryItem.map((item, index) => {
                    const active = category === item.category_title;
                    return (
                        <button
                            key={index}
                            type='button'
                            onClick={() => setCategory(item.category_title)}
                            className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 transform hover:scale-105 ${
                                active
                                    ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-black shadow-lg shadow-amber-500/30'
                                    : 'bg-gray-800/50 text-gray-300 border border-gray-700 hover:bg-gray-700 hover:border-gray-600'
                            }`}
                        >
                            <span className='flex items-center gap-2'>
                                {item.category_title}
                            </span>
                        </button>
                    );
                })}
            </div>

            {/* Menu Grid - Card Layout */}
            {filteredProducts.length > 0 ? (
                <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'>
                    {filteredProducts.map((product) => (
                        <div
                            key={product._id}
                            className='bg-gray-900/80 backdrop-blur-sm rounded-2xl overflow-hidden border border-gray-800 transition-all duration-300 hover:shadow-2xl hover:shadow-amber-500/20 hover:border-amber-500/50 group'
                            onMouseEnter={() => setHoveredId(product._id)}
                            onMouseLeave={() => setHoveredId(null)}
                        >
                            {/* Image Container */}
                            <div className='relative h-48 overflow-hidden'>
                            <img
                                    src={product.imageUrl}
                                    alt={product.name}
                                    className={`w-full h-full object-cover transition-transform duration-500 ${
                                        hoveredId === product._id ? 'scale-110' : 'scale-100'
                                    }`}
                                />
                                {/* Category Badge */}
                                <div className='absolute top-3 left-3'>
                                    <span className='px-3 py-1 bg-black/60 backdrop-blur-sm text-amber-400 text-xs font-medium rounded-full capitalize'>
                                        {product.categoryItem}
                                    </span>
                                </div>
                                {/* Price Badge */}
                                <div className='absolute top-3 right-3'>
                                    <span className='px-3 py-1 bg-amber-500 text-black text-sm font-bold rounded-full'>
                                        ${product.price}
                                    </span>
                                </div>
                                {/* Overlay on hover */}
                                <div className={`absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent transition-opacity duration-300 ${
                                    hoveredId === product._id ? 'opacity-100' : 'opacity-0'
                                }`}>
                                    <div className='absolute bottom-3 left-3 right-3'>
                                        <button className='w-full py-2 bg-amber-500 text-black font-semibold rounded-lg transform translate-y-4 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 hover:bg-amber-400'>
                                            Add to Cart
                                        </button>
                                    </div>
                                </div>
                            </div>

                            {/* Content */}
                            <div className='p-4'>
                                <h3 className='text-lg font-bold text-white mb-2 group-hover:text-amber-400 transition-colors'>
                                    {product.name}
                                </h3>
                                <p className='text-gray-400 text-sm line-clamp-2'>
                                    {product.description}
                                </p>
                                {/* Rating */}
                                <div className='flex items-center gap-1 mt-3'>
                                    {[...Array(5)].map((_, i) => (
                                        <svg
                                            key={i}
                                            className={`w-4 h-4 ${i < 4 ? 'text-amber-400' : 'text-gray-600'}`}
                                            fill='currentColor'
                                            viewBox='0 0 20 20'
                                        >
                                            <path d='M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z' />
                                        </svg>
                                    ))}
                                    <span className='text-gray-500 text-xs ml-2'>(4.5)</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className='text-center py-20'>
                    <div className='inline-block p-6 rounded-full bg-gray-800/50 mb-4'>
                        <svg className='w-16 h-16 text-gray-600' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                            <path strokeLinecap='round' strokeLinejoin='round' strokeWidth='2' d='M12 6v6m0 0v6m0-6h6m-6 0H6' />
                        </svg>
                    </div>
                    <h3 className='text-xl font-semibold text-gray-400 mb-2'>No items found</h3>
                    <p className='text-gray-500'>Try selecting a different category</p>
                </div>
            )}
        </div>
    );
};

export default MenuDisplay;

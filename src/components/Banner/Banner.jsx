import React from 'react';
import './Banner.css';

const Banner = () => {
    return (
        <div className="banner-container">
            <div className="max-w-screen-xl mx-auto px-20 py-30 text-left ">
                <h1 className="text-4xl font-bold mb-6 leading-tight text-white">
                    Bid on Unique Items from <br /> Around the World
                </h1>
                <p className="text-sm mb-6 text-gray-200">
                    Discover rare collectibles, luxury goods, and vintage <br className="hidden md:block" /> treasures in our curated Gadgets
                </p>
                <button className="bg-blue-400 text-white text-sm font-medium px-8 py-2 rounded-full w-fit">
                    Explore Gadgets
                </button>
            </div>
        </div>
    );
};

export default Banner;



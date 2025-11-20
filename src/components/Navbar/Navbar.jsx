
import React from 'react';

const Navbar = () => {
    return (
        <div className="bg-base-100 w-full">
            <div className="max-w-screen-xl mx-auto  px-20 py-2 flex items-center justify-between">
                
                <div className="flex justify-evenly">
                    <a className="text-2xl text-blue-800">
                        Gadget<span className="font-bold text-yellow-500">Hub</span>
                    </a>
                </div>

               
                <div className="flex gap-10 ">
                    <a className="font-medium text-gray-700">Home</a>
                    <a className="font-medium text-gray-700">Gadgets</a>
                    <a className="font-medium text-gray-700">Categories</a>
                    <a className="font-medium text-gray-700">How to Works</a>
                </div>

                <div className="flex items-center gap-4">
                    <div className="dropdown dropdown-end">
                        <div tabIndex={0} role="button" className="btn btn-ghost btn-circle">
                            <div className="indicator">
                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#000000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 17H2a3 3 0 0 0 3-3V9a7 7 0 0 1 14 0v5a3 3 0 0 0 3 3zm-8.27 4a2 2 0 0 1-3.46 0"></path></svg>
                                <span className="badge badge-xs indicator-item bg-blue-100 rounded-full">9</span>
                            </div>
                        </div>
                    </div>

                    <div className="avatar">
                        <div className="w-10 rounded-full border-2 border-blue-400">
                            <img alt="Profile" src="/images/Ellipse 19.png" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Navbar;



import React from 'react';
import { FaLaptop, FaChartLine, FaWallet } from 'react-icons/fa'; 

const Footer = () => {
  return (
    <footer className='text-center pt-10    mx-auto'>
      <h2 className='text-2xl text-blue-800'>
        Gadget<span className='font-bold text-yellow-500'>Hub</span>
      </h2>

      <div className='text-md space-x-4 py-3 font-medium'>
        <a>Bid.</a>
        <a>Win.</a>
        <a>Own.</a>
      </div>

      <div className='space-x-7 text-sm mt-2 font-medium'>
        <a>Home</a>
        <a>Gadgets</a>
        <a>Categories</a>
        <a>How it Works</a>
      </div>

      
      <div className='flex justify-center gap-10  items-center  border-b-2 border-gray-200 px-3'>
        <div className='py-12 mt-4'>
          <FaLaptop className='text-blue-600 text-4xl mx-auto mb-3' />
          <h3 className='text-md font-semibold'>Select Your Gadgets</h3>
          <p className='text-sm text-gray-500'>
            Explore the latest innovative gadgets and tech <br></br>essentials that enhance your lifestyle<br></br> and simplify everyday tasks.
          </p>
        </div>

        <div className='py-12 md:mb-0 max-w-sm'>
          <FaChartLine className='text-blue-600 text-4xl mx-auto mb-3' />
          <h3 className='text-md font-semibold'>Smart Investment</h3>
          <p className='text-sm text-gray-500'>
          Make informed investments to grow your tech <br></br>assets and stay ahead in the digital economy.
          </p>
        </div>

        <div className='py-12 max-w-sm'>
          <FaWallet className='text-blue-600 text-4xl mx-auto mb-3' />
          <h3 className='text-md font-semibold'>Easy Payment</h3>
          <p className='text-sm text-gray-500'>
            Secure and fast payment methods that <br></br>save your time and stress.
          </p>
        </div>
      </div>
<div>
    
</div>

    <h1 className='text-md font-semibold text-gray-600 mt-2'>Follow Us</h1>
    <div className='flex gap-2  justify-center mt-2'>
        <img className='w-5 h-5' src='/images/icons8-facebook-48.png'/>
        <img className='w-5 h-5' src='/images/icons8-instagram-logo-94.png '/>
        <img className='w-5 h-5' src='/images/icons8-twitter-bird-48.png '/>
        <img className='w-5 h-5' src='/images/icons8-youtube-48.png '/>
</div>
      <p className='text-sm mt-4 text-gray-600'>© 2025 GadgetsRoom. All rights reserved.</p>
      
    </footer>
  );
};

export default Footer;



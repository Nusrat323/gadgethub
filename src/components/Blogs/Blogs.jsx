import React, { useEffect, useState } from 'react';
import { toast, ToastContainer, Bounce } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Blogs = () => {
  const [blogs, setBlogs] = useState([]);
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    fetch('/blog.json')
      .then((response) => response.json())
      .then((data) => {
        setBlogs(data);
      });
  }, []);

  const toggleFavorite = (item) => {
    const exists = favorites.find(fav => fav.id === item.id);
    if (exists) {
      setFavorites(favorites.filter(fav => fav.id !== item.id));
      toast.warn('🦄 Item Removed From Favorites!', {
        position: "top-right",
        autoClose: 2000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
        transition: Bounce,
      });
    } else {
      setFavorites([...favorites, item]);
      toast("🦄 Item Added to your Favorite Lists", {
        position: "top-right",
        autoClose: 2000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
        transition: Bounce
      });
    }
  };

  const isFavorite = (id) => favorites.some(fav => fav.id === id);
  const totalCost = favorites.reduce((sum, item) => sum + parseFloat(item.currentBidPrice.replace('$', '')), 0);

  return (
    <div className='bg-blue-50 pb-16 '>
      <ToastContainer />

      <h2 className='text-xl font-bold pt-28 mb-2 text-[#0E2954] max-w-screen-xl mx-auto px-14'>
        ActiveGadgets
      </h2>
      <p className='text-sm mb-3 font-medium max-w-screen-xl mx-auto px-14'>
        Discover and bid on extraordinary items
      </p>

      
      <div className='max-w-screen-xl mx-auto flex items-start gap-6 px-14'>
        <div className='bg-white border border-solid border-blue-300 rounded-xl w-[65%] px-4 py-14 shadow-lg'>
          <div className="rounded-xl overflow-hidden border-2 border-gray-600">
            <table className='w-full'>
              <thead>
                <tr className='border border-solid border-gray-600'>
                  <th className='font-medium py-4 pr-32'>Items</th>
                  <th className='font-medium py-4 pr-8'>Current Bid</th>
                  <th className='font-medium py-4 pr-8'>Time Left</th>
                  <th className='font-medium py-4 pr-8'>Bid Now</th>
                </tr>
              </thead>
              <tbody>
                {blogs.map(blog => (
                  <tr className='border-b border-solid border-gray-600' key={blog.id}>
                    <td style={{ padding: '8px', display: 'flex', alignItems: 'center' }}>
                      <img
                        src={blog.image}
                        alt={blog.title}
                        style={{
                          width: '60px',
                          height: '60px',
                          objectFit: 'cover',
                          borderRadius: '8px',
                          marginRight: '10px',
                          marginLeft: '3px'
                        }}
                      />
                      <span className='text-[#0E2954] text-sm font-semibold'>{blog.title}</span>
                    </td>
                    <td className='text-sm font-medium pl-5 text-[#0E2954]'>{blog.currentBidPrice}</td>
                    <td className='text-sm font-medium pl-2 text-[#0E2954]'>{blog.timeLeft}</td>
                    <td className='pl-7'>
                      <i
                        className={`fa-heart ${isFavorite(blog.id) ? "cursor-not-allowed" : "cursor-pointer"} fa-${isFavorite(blog.id) ? 'solid text-red-500' : 'regular text-gray-500'}`}
                        onClick={() => {
                          if (!isFavorite(blog.id)) {
                            toggleFavorite(blog);
                          }
                        }}
                      ></i>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-white border border-solid border-blue-300 rounded-xl w-[330px]  p-4 shadow-lg ml-8">
          <h3 className="text-lg font-bold text-blue-500 pb-4 text-center border-b-2 border-solid border-gray-500">
            <i className="fa-regular fa-heart"></i> Favourite Items
          </h3>

          {favorites.length === 0 ? (
            <div className='text-center py-4'>
              <h2 className="text-xl font-semibold text-gray-700">No favourites yet</h2>
              <p className='text-sm text-gray-600 font-medium'>Click the heart icon on any item to add it to your favourite</p>
              <div className="my-5 flex justify-between border-t-2 border-solid border-gray-500">
                <span className='mt-4 text-sm font-semibold'>Total Bids Amount :</span>
                <span className='mt-4 text-md font-bold'>${totalCost.toFixed(2)}</span>
              </div>
            </div>
          ) : (
            <>
              {favorites.map(item => (
                <div key={item.id} className="flex justify-between items-center border-2 border-solid border-gray-600 rounded-lg py-3 px-2 my-3">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-12 h-12 rounded-lg object-cover border border-solid border-gray-600"
                  />
                  <div className='mx-2'>
                    <p className="text-xs font-medium">{item.title}</p>
                    <p className="text-xs font-medium">{item.currentBidPrice}</p>
                    <p className="text-xs font-medium">Bids: {item.bidCount}</p>
                  </div>
                  <span
                    onClick={() => toggleFavorite(item)}
                    className="hover:text-red-600 text-xl cursor-pointer"
                  >
                    &times;
                  </span>
                </div>
              ))}
              <div className="my-5 font-medium flex justify-between border-t-2 border-solid border-gray-500">
                <span className='mt-4 text-md font-semibold'>Total Bids Amount :</span>
                <span className='mt-4 text-lg font-bold'>${totalCost.toFixed(2)}</span>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Blogs;


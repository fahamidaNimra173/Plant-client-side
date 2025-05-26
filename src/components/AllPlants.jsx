import React, { useState, useEffect } from 'react';
import { useLoaderData, useNavigate } from 'react-router';

const AllPlants = () => {
  const plants = useLoaderData();
  const [sortedPlants, setSortedPlants] = useState([]);
     const [loading,setLoading]=useState(true)
  const [sortBy, setSortBy] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    let sorted = [...plants];
    if (sortBy === "Easy" || sortBy === "Moderate" || sortBy === "Difficult") {
      sorted = sorted.filter(plant => plant.care === sortBy);
    }
     setTimeout(() => {
     setSortedPlants(sorted);
    setLoading(false);
  }, 1000)
   
  }, [plants, sortBy]);

  const handleDetails = (id) => {
    navigate(`/viewDetails/${id}`);
  };
   if(loading){
      return ( <div className="flex items-center mx-auto w-1/2 justify-center h-screen ">
      <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-green-600 border-solid"></div>
      <p className="ml-4 text-xl  font-semibold text-green-800">Loading...</p>
    </div>)
    }

  return (
    <div className='bg-[url(https://i.ibb.co/TMTzd0Hw/top-view-arrangement-green-leaves-with-empty-frame.jpg)] bg-cover  bg-no-repeat'>
        <h1 className='text-center py-11 font-extrabold text-3xl lobster text-white shadow-md text-shadow-md text-shadow-black shadow-black'>All Plant Are Listed Here</h1>
      <div className="flex mb-6  justify-end items-center gap-2 p-2">
        <label className="text-white lg:text-purple-700 lg:text-shadow-none font-bold text-shadow-md text-shadow-black">Sort by Care Level:</label>
        <select
          className="select select-bordered select-sm text-purple-700 font-semibold"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
        >
          <option value="">All</option>
          <option value="Easy">Easy</option>
          <option value="Moderate">Moderate</option>
          <option value="Difficult">Difficult</option>
        </select>
      </div>
      <div className="overflow-x-auto mx-auto px-3">
        <table className="table bg-amber-100 mb-15 shadow-2xl shadow-black">
          <thead>
            <tr>
              <th className='text-[20px] font-bold text-purple-700'>plant</th>
              <th className='hidden md:block font-bold text-purple-700'>Description</th>
              <th className='text-[20px] font-bold text-purple-700 '>Care Level</th>
              <th className='hidden md:block text-[20px] font-bold text-purple-700'>Watering Frequency</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {sortedPlants.map(plant =>
              <tr key={plant._id}>
                <td>
                  <div className="flex items-center gap-3">
                    <div className="avatar">
                      <div className="mask mask-squircle h-12 w-12">
                        <img src={plant.photo} alt="Avatar Tailwind CSS Component" />
                      </div>
                    </div>
                    <div>
                      <div className="font-bold text-[18px]">{plant.PlantName}</div>
                      <div className=" opacity-70 text-[15px] font-medium">{plant.category}</div>
                    </div>
                  </div>
                </td>
                <td className='hidden md:block text-[15px] font-medium'>
                  {plant.description}
                </td>
                <td>{plant.care}</td>
                <th className='hidden  md:flex md:flex-col md:gap-3'>
                  <button className="btn btn-ghost btn-xs text-[15px]">{plant.water}</button>
                  <button className='btn bg-purple-600 text-white font-bold' onClick={() => handleDetails(plant._id)}>View Details</button>
                </th>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AllPlants;

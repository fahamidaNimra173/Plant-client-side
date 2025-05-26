import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router';

const ViewDetails = () => {
     const {id}=useParams()
     const[plantDetails,setPlantDetails]=useState([])
     const [loading,setLoading]=useState(true)
     useEffect(()=>{
        setLoading(true)
            fetch('https://plant-app-server.vercel.app/plants').then(res=>res.json()).then(data=>{
                
              const plants = data.filter(plant=>
                plant._id===id);
                setPlantDetails(plants)
                 console.log(plants)
              
               setLoading(false)
            //  setInfo(appData)
            
                },
                 
            )
          
            },[])
     console.log(id)
        if(loading){
      return ( <div className="flex items-center mx-auto w-1/2 justify-center h-screen ">
      <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-green-600 border-solid"></div>
      <p className="ml-4 text-xl  font-semibold text-green-800">Loading...</p>
    </div>)
    }
    return (
        <div className='px-8 lg:px-30 py-20 bg-[url(https://i.ibb.co/C59xwG2s/top-view-collection-leaves-background.jpg)] bg-cover  bg-no-repeat'>
            <div className='mx-auto  text-center'>
               
                    {
                plantDetails.map(plantInfo=>
                    <div className='lg:px-12 px-3 py-11 bg-pink-200 shadow-2xl shadow-black rounded-2xl'>
                         <h1 className='text-3xl mb-5 text-green-700 font-bold rubik-dirt'>Get to Know This Plant</h1>
                        <div>
                            <img className='rounded-3xl shadow-2xl shadow-black mb-20 mx-auto w-2/5' src={plantInfo.photo} alt="" />
                        </div>
                        <div className='space-y-3'>
                            <h1 className='text-2xl font-bold text-purple-800 lobster'>Plant Name: {plantInfo.PlantName}</h1>
                            <h1 className='text-[18px] font-medium text-purple-800'>Plant Category: {plantInfo.category} </h1>
                            <h1 className='text-[18px] font-medium text-black'>The health condition of this plant:<br/> <span className='text-green-700 font-semibold lobster'>{plantInfo.health} </span></h1>
                            <h1 className='text-[22px] font-bold text-pink-700'>{plantInfo.description}</h1>
                            <h1 className='text-[18px] font-medium text-black'>This plant needs {plantInfo.care} care</h1>
                            <div className='flex flex-col lg:justify-between lg:flex-row px-7'>
                                <h1 className='bg-white md:px-6 px-3 py-2 rounded-2xl md:text-[20px] text-[16px] my-5  font-medium '>Last Watered Date: {plantInfo.last}</h1>
                                <h1 className='bg-white md:px-6 px-3 py-2 rounded-2xl md:text-[20px] text-[16px] my-5  font-medium '>Next Watering Date:{plantInfo.next}</h1>
                            </div>
                            
                            
                            
                        </div>
                        
                    </div>
                )
            }
            </div>

            
        </div>
    );
};

export default ViewDetails;
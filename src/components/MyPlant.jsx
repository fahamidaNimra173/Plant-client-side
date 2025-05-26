import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../AuthContext';
import Swal from 'sweetalert2';
import { Link, NavLink} from 'react-router';

const MyPlant = () => {
     const {user,loading}=useContext(AuthContext)
     
     console.log('gvvhgswghhwg',user)
    //  const navigation=useNavigate()
    //    console.log('user mail',user.email)
     const[myPlant,setMyPlant]=useState([])
         
        useEffect(()=>{
         

            if(user && user.email){ 
                 fetch('https://plant-app-server.vercel.app/plants')
                 .then(res=>res.json())
                 .then(data=>{
                    
                  const plants = data.filter(plant=>
                    plant.email===user.email);
                    setMyPlant(plants)
                     console.log(plants)
                  
                   
                //  setInfo(appData)
                
                    },
                     
                )}
            
              
                },[user,loading])
                console.log('this is my plant',myPlant)
    

                const handleDelete=(id)=>{
                    console.log(id)
                    Swal.fire({
                          title: "Are you sure?",
                          text: "You won't be able to revert this!",
                          icon: "warning",
                          showCancelButton: true,
                          confirmButtonColor: "#3085d6",
                          cancelButtonColor: "#d33",
                          confirmButtonText: "Yes, delete it!"
                        }).then((result) => {
                            console.log(result.isConfirmed)
                          if (result.isConfirmed) {
                          
                            fetch(`https://plant-app-server.vercel.app/plants/${id}`,{
                                method:'DELETE'
                            }).then(res=>res.json()).then(data=>{
                                if(data.deletedCount){
                                    Swal.fire({
                                        text: "Your plant information has been deleted.",
                                        title: "Deleted!",
                                        icon: "success"
                            });
                            const remainingPlnat= myPlant.filter(plant=>plant._id!==id)
                            setMyPlant(remainingPlnat)
                                }
                                console.log('data is deleted',data)
                            })
                          
                            
                          }
                        });

                }
               
    
       return (
       
      
        <div>
            <h1 className='text-3xl text-center mt-18 font-bold text-green-700'>My Listed  Plants</h1>
            <div className='grid md:grid-cols-2 my-20 gap-7 mx-6 lg:mx-20 lg:grid-col-3 grid-col-1'>
                {
                myPlant.map(plant=>
                    <div className="card bg-pink-200  shadow-sm flex ">
                <figure>
                  <img className='h-56 lg:w-64 '
                    src={plant.photo}
                    alt="plant" />
                </figure>
                <div className="card-body">
                     <div className='text-center'>
                      <div className="font-bold text-[28px]">{plant.PlantName}</div>
                      <div className=" opacity-70 text-[15px] font-medium">{plant.category}</div>
                      <p className='text-[20px] font-medium  '>{plant.description}</p>
                      <h1 className='text-[18px] font-medium text-black'>This plant needs {plant.care} care</h1>
                            <div className='flex flex-col lg:justify-between lg:flex-row gap-3 px-7'>
                                <h1 className='bg-white md:px-6 px-3 py-2 rounded-2xl md:text-[20px] text-[16px] my-5  font-medium '>Last Watered Date: {plant.last}</h1>
                                <h1 className='bg-white md:px-6 px-3 py-2 rounded-2xl md:text-[20px] text-[16px] my-5  font-medium '>Next Watering Date:{plant.next}</h1>
                            </div>
                    </div>
                  
                  
                   <div className=' flex items-center justify-between'>
                            <Link to={`/update/${plant._id}`}><button className='btn bg-blue-500 text-white'>Update</button></Link>
                            
                            <button onClick={()=>handleDelete(plant._id)} className='btn bg-blue-500 text-white'>Delete</button>
                        </div>
                </div>
            </div>
                )
            }
           
            </div>
            {
                myPlant.length===0&&
                <div className='mb-32 mt-16 text-center font-bold chicle text-3xl'>
                    <img className='md:h-60 lg:h-96 w-fit mx-auto mb-11 rounded-2xl shadow-2xl shadow-black' src="https://i.ibb.co/mrw1Xv8q/young-man-portrait.jpg" alt="" />
                    <h1 className='text-3xl '>You have not added any plants.<br/> please add plants to see Your Plant List</h1>
                </div>
                
            }
        </div>
    );
};

export default MyPlant;
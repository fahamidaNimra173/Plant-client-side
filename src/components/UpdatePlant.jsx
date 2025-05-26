import React from 'react';
import { useLoaderData } from 'react-router';
import Swal from 'sweetalert2';

const UpdatePlant = () => {
    const plant=useLoaderData()
    console.log(plant)
   
    const handleUpdate=e=>{
        e.preventDefault()
        console.log('i am updated')
         const form=e.target
        const formData= new FormData(form)
        const UpdatePlantData= Object.fromEntries(formData.entries())
        console.log(UpdatePlantData)
        fetch(`https://plant-app-server.vercel.app/plants/${plant._id}`,{
            method:'PUT',
            headers:{
                'content-type':"application/json"
            },
            body:JSON.stringify(UpdatePlantData)
        }).then(res=>res.json()).then(data=>{
            
           if(data.matchedCount){ Swal.fire({
              title: "Your plant data is updated!",
              icon: "success",
              draggable: true
            });}

            console.log(data)})
    }
    return (
        <div>
            <h1 className='text-3xl font-bold'>update page:</h1>
              <form onSubmit={handleUpdate}  autoComplete="off" className="text-center pt-6 md:pt-15 text-white font-medium text-[18px]  shadow-purple-700 border rounded-lg rounded-t-md shadow-2xl  bg-linear-to-b from-purple-700 to-purple-50 opacity-100 border-base-300 w-full mx-auto r z-10   p-4">
        
                 <legend className=" text-center mb-5 text-white shadow-2xl py-3 rounded-4xl text-3xl lobster">Add Your Plant</legend>
                 <label className="label mt-5 md:mt-8 text-white mb-2.5 -tracking-tighter text-[20px] text-shadow-2xs text-shadow-gray-700 chicle">Plant Photo URL</label><br/>
                 <input type="text" className="input text-gray-700 mb-2 w-full" name='photo' placeholder="Photo" defaultValue={plant.photo} /><br/>
                 <label className="label mt-5 md:mt-8 text-white mb-2.5 -tracking-tighter text-[20px] text-shadow-2xs text-shadow-gray-700 chicle">Plant Name</label><br/>
                 <input type="text" className="input text-gray-700 mb-2 " name='PlantName' autoComplete="off" placeholder="Name" defaultValue={plant.PlantName} /><br/>
                 <label className="label mt-5 md:mt-8 text-white mb-2.5 -tracking-tighter text-[20px] text-shadow-2xs text-shadow-gray-700 chicle">Category of your Plant</label><br/>
                 <select name='category' defaultValue={plant.category}  className="select select-success text-blue-900 text-21px] font-bold">
                     <option disabled={true}>Select a Category</option>
                     <option>Vegetables</option>
                     <option>Herbs</option>
                     <option>Flowering Plants</option>
                     <option>Medicinal Plants</option>
                     <option>Indoor Plants</option>
                     <option>Shrubs</option>
                     <option> Succulents</option>
                     <option>Aquatic Plants</option>
                 </select><br/>
                  <label className="label mt-5 md:mt-8 text-white mb-2.5 -tracking-tighter text-[20px] text-shadow-2xs text-shadow-gray-700 chicle">Description of your plant</label><br/>
                 <input type="text" className="input text-gray-700 mb-2 " name='description' defaultValue={plant.description} autoComplete="off" placeholder="description" /><br/>
                 <label className="label mt-5 md:mt-8 text-white mb-2.5 -tracking-tighter text-[20px] text-shadow-2xs text-shadow-gray-700 chicle">Care Level</label><br/>
                 <select  name='care' defaultValue={plant.care} className="select select-success text-blue-900 text-21px] font-bold" placeholder='select care level' >
                     <option disabled={true}>Care Level</option>
                     <option>Easy</option>
                     <option>Moderate</option>
                     <option>Difficult</option>
                 </select><br/>
                 <label className="label mt-5 md:mt-8 text-white mb-2.5 -tracking-tighter text-[20px] text-shadow-2xs text-shadow-gray-700 chicle">Watering Frequency</label><br/>
                <select defaultValue={plant.water} name='water' className="select select-success text-blue-900 text-21px] font-bold"  >
                     <option disabled={true}>Watering Frequency</option>
                     <option>Every days</option>
                     <option>Every 2 days</option>
                     <option>Every 3 days</option>
                     <option>Every 4 days</option>
                     <option>Every 5 days</option>
                     <option>Every 6 days</option>
                     <option>Every week</option>

                 </select><br/>
                 <label className="label mt-5 md:mt-8 text-white mb-2.5 -tracking-tighter text-[20px] text-shadow-2xs text-shadow-gray-700 chicle">Last Watered Date</label><br/>
                 <input type="date" name='last' defaultValue={plant.last} className="input text-blue-900 text-21px" /><br/>
                 <label className="label mt-5 md:mt-8 text-white mb-2.5 -tracking-tighter text-[20px] text-shadow-2xs text-shadow-gray-700 chicle">Next Watering Date</label><br/>
                 <input type="date" name='next' defaultValue={plant.next} className="input text-blue-900 text-21px" /><br/>


                 <label className="label mt-5 md:mt-8 text-white mb-2.5 -tracking-tighter text-[20px] text-shadow-2xs text-shadow-gray-700 chicle">Health Status</label><br/>
                 <input type="text"  className="input text-gray-700 mb-2 " name='health' defaultValue={plant.health} autoComplete="off" placeholder="Health Status" /><br/>
                 <label className="label mt-5 md:mt-8 text-white mb-2.5 -tracking-tighter text-[20px] text-shadow-2xs text-shadow-gray-700 chicle">Email</label><br/>
                 <input type="email" name='email' value={plant.email} className="input text-gray-700 mb-2" autoComplete="off"  placeholder="Email" /><br/>



                <label className="label mt-5 md:mt-8 text-white mb-2.5 -tracking-tighter text-[20px] text-shadow-2xs text-shadow-gray-700 chicle">User Name</label><br/>
                 <input type="text" className="input text-gray-700 mb-2" name='UserName' value={plant.UserName} placeholder="name" /><br/>

                 <button id='btn-sign' className="btn text-shadow-2xs text-shadow-gray-700 shadow-2xl bg-purple-500 mt-17 mb-7 text-white chicle font-bold text-[20px] -tracking-tighter  ">Update </button><br/>
        
            </form>
            
        </div>
    );
};

export default UpdatePlant;
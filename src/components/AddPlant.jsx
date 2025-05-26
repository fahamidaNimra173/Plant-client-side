import React from 'react';
import Swal from 'sweetalert2';

const AddPlant = () => {

    const handleSubmit=e=>{
        e.preventDefault()
        console.log('i am clicked')
        const form=e.target
        const formData= new FormData(form)
        const plantData= Object.fromEntries(formData.entries())
        
       
        fetch('https://plant-app-server.vercel.app/plants',{
            method:'POST',
            headers:{
                'content-type':"application/json"
            },
            body:JSON.stringify(plantData)
        }).then(res=>res.json()).then(data=>{
             if(data.insertedId){
            Swal.fire({
                title: "You have Successfully added a plant!",
                icon: "success",
                draggable: true
                    });
                       form.reset();
         }
            console.log('data are coming from db',data)})
         console.log(plantData)
        
    }

    return (
        <div>
             <form onSubmit={handleSubmit}  autoComplete="off" className="text-center pt-6 md:pt-15 text-white font-medium text-[18px]  shadow-purple-700 border rounded-lg rounded-t-md shadow-2xl  bg-linear-to-b from-purple-700 to-purple-50 opacity-100 border-base-300 w-full mx-auto r z-10   p-4">
        
                 <legend className=" text-center mb-5 text-white shadow-2xl py-3 rounded-4xl text-3xl lobster">Add Your Plant</legend>
                 <label className="label mt-5 md:mt-8 text-white mb-2.5 -tracking-tighter text-[20px] text-shadow-2xs text-shadow-gray-700 chicle">Plant Photo URL</label><br/>
                 <input required  type="text" className="input text-gray-700 mb-2 bg-white" name='photo' placeholder="Photo" /><br/>
                 <label className="label mt-5 md:mt-8 text-white mb-2.5 -tracking-tighter text-[20px] text-shadow-2xs text-shadow-gray-700 chicle">Plant Name</label><br/>
                 <input required  type="text" className="input text-gray-700 mb-2 bg-white "  name='PlantName' autoComplete="off" placeholder="Name" /><br/>
                 <label className="label mt-5 md:mt-8 text-white mb-2.5 -tracking-tighter text-[20px] text-shadow-2xs text-shadow-gray-700 chicle">Category of your Plant</label><br/>
                 <select required  defaultValue="Pick a category" name='category' className="select bg-white select-success text-blue-900 text-21px] font-bold">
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
                 <input required  type="text" className="input bg-white text-gray-700 mb-2 " name='description' autoComplete="off" placeholder="description" /><br/>
                 <label className="label mt-5 md:mt-8 text-white mb-2.5 -tracking-tighter text-[20px] text-shadow-2xs text-shadow-gray-700 chicle">Care Level</label><br/>
                 <select required  defaultValue="Pick your care level" name='care' className="select bg-white select-success text-blue-900 text-21px] font-bold" placeholder='select care level' >
                     <option disabled={true}>Care Level</option>
                     <option>Easy</option>
                     <option>Moderate</option>
                     <option>Difficult</option>
                 </select><br/>
                 <label className="label mt-5 md:mt-8 text-white mb-2.5 -tracking-tighter text-[20px] text-shadow-2xs text-shadow-gray-700 chicle">Watering Frequency</label><br/>
                <select required  defaultValue="Pick a watering Frequency" name='water' className="select bg-white select-success text-blue-900 text-21px] font-bold"  >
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
                 <input required  type="date" name='last' className="input bg-white text-blue-900 text-21px" /><br/>
                 <label className="label mt-5 md:mt-8 text-white mb-2.5 -tracking-tighter text-[20px] text-shadow-2xs text-shadow-gray-700 chicle">Next Watering Date</label><br/>
                 <input required  type="date" name='next' className="input bg-white text-blue-900 text-21px" /><br/>


                 <label className="label mt-5 md:mt-8 text-white mb-2.5 -tracking-tighter text-[20px] text-shadow-2xs text-shadow-gray-700 chicle">Health Status</label><br/>
                 <input required  type="text"  className="input bg-white text-gray-700 mb-2 " name='health' autoComplete="off" placeholder="Health Status" /><br/>
                 <label className="label mt-5 md:mt-8 text-white mb-2.5 -tracking-tighter text-[20px] text-shadow-2xs text-shadow-gray-700 chicle">Email</label><br/>
                 <input required  type="email" name='email' className="input bg-white text-gray-700 mb-2" autoComplete="off"  placeholder="Email" /><br/>



                <label className="label mt-5 md:mt-8 text-white mb-2.5 -tracking-tighter text-[20px] text-shadow-2xs text-shadow-gray-700 chicle">User Name</label><br/>
                 <input required  type="text" className="input bg-white text-gray-700 mb-2" name='UserName' placeholder="User Name" /><br/>

                 <button id='btn-sign' className="btn text-shadow-2xs text-shadow-gray-700 shadow-2xl bg-purple-500 mt-17 mb-7 text-white chicle font-bold text-[20px] -tracking-tighter  ">Add Plant</button><br/>
        
            </form>
            
        </div>
    );
};

export default AddPlant;
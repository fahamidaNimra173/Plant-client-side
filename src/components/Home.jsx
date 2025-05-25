import React, { useEffect, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/effect-cards';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { EffectFade, Navigation, Pagination } from 'swiper/modules';
import '../App.css'
import { useLoaderData, useNavigate } from 'react-router';
import { EffectCards } from 'swiper/modules';
const Home = () => {

    const plantsData=useLoaderData()
    const navigate=useNavigate()
    const [plant,setPlants]=useState([])
    useEffect(()=>{
      const newlySix=plantsData.slice(-6)
      setPlants(newlySix)
    },[])
    console.log('this is plant',plant)


    
    const handleDetails=(id)=>{
      // e.preventDefault();
      
      console.log('i am ckicked',id)
      navigate(`/viewDetails/${id}`)




       
    }
    return (
   <>
   <div className='mx-4 mb-8 shadow-2xl shadow-white'>
         <Swiper 
        spaceBetween={30}
        effect={'fade'}
        navigation={true}
        pagination={{
          clickable: true,
        }}
        modules={[EffectFade, Navigation, Pagination]}
        className="mySwiper"
      >

        <SwiperSlide>
           <div className="hero min-h-screen"
                    style={{
                       backgroundImage: 
                        `linear-gradient(to bottom, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0.8) 100%),
                         url('https://i.ibb.co/QvTVz05n/7853747.jpg')`,
                      
                     }}>
                        
                      <div className=" flex justify-end items-center w-full h-full sm:px-5 px-1 py-3 md:px-20">

                      <div className='lg:w-1/2  mask-x-to-neutral-700 md:w-2/3 mx-5 md:mx-15 shadow-inner  shadow-green-00 rounded-md px-5 sm:px-10   bg-clip-padding backdrop-filter backdrop-blur-md bg-opacity-30 border py-11 border-gray-200 '>
                               <h1 className='text-3xl font-bold rubik-dirt text-shadow-2xs  text-white '>Grow Green. Grow Smart.</h1>
                           <p className='text-[22px] font-semibold text-white overpass my-5'>Welcome to your intelligent plant companion. Track watering, set reminders, monitor health — everything your plants need to thrive, all in one place.</p> 
                           </div>

                     </div>


                 
      </div>
        </SwiperSlide>
       

     <SwiperSlide>
          <div className="hero min-h-screen"
                    style={{
                       backgroundImage: 
                        `linear-gradient(to bottom, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0.8) 100%),
                         url('https://i.ibb.co/4wVnVCvq/7004826.jpg')`,
                      
                     }}>
 
              <div className=" flex justify-end items-center w-full h-full sm:px-5 px-1 py-3 md:px-20">

                      <div className='lg:w-1/2  mask-x-to-neutral-700 md:w-2/3 mx-5 md:mx-15 shadow-inner  shadow-green-00 rounded-md px-5 sm:px-10   bg-clip-padding backdrop-filter backdrop-blur-md bg-opacity-30 border py-11 border-gray-200 '>
                               <h1 className='text-3xl font-bold rubik-dirt  text-shadow-2xs  text-white'>Turn Daily Care into a Garden Ritual.</h1>
                           <p className='text-[22px] font-semibold text-white overpass my-5'>Simplify your plant care journey. Manage all your plants, tasks, and progress — anytime, on any device.</p> 
                           </div>

                 </div>      


               
      </div>
        </SwiperSlide>

     <SwiperSlide>
         <div className="hero min-h-screen"
                    style={{
                       backgroundImage: 
                        `linear-gradient(to bottom, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0.8) 100%),
                         url('https://i.ibb.co/BKwqLTvB/Screenshot-2025-05-21-212653.png')`,
                      
                     }}>
                          <div className=" flex justify-start items-center w-full h-full sm:px-5 px-1 py-3 md:px-20">

                      <div className='lg:w-1/2  mask-x-to-neutral-700 md:w-2/3 mx-5 md:mx-15 shadow-inner  shadow-green-00 rounded-md px-5 sm:px-10   bg-clip-padding backdrop-filter backdrop-blur-md bg-opacity-30 border py-11 border-gray-200 '>
                               <h1 className='text-3xl font-bold rubik-dirt  text-shadow-2xs  text-white'>Care for Your Plants Like Never Before.</h1>
                           <p className='text-[22px] font-semibold text-white overpass my-5'>Your digital plant caretaker is here. Whether it’s a succulent or a fern, track every task and watch your plants flourish under your guidance.

</p> 
                           </div>

                 </div>
                
    </div>
        </SwiperSlide>
   
      </Swiper>

      {/* new plant section */}
      <div><h1 className='text-4xl font-bold text-green-700 text-center mt-20 mb-12'>Freshly Updated Plants</h1></div>
      <div className='grid lg:grid-cols-3 md:grid-cols-2 gap-7 my-9 lg:mx-20 md:mx-10 mx-5'>
           {
            plant.map(plant=>(
            <div className='flex sm:flex-row flex-col items-center bg-blue-200 rounded-2xl gap-7 shadow-2xl shadow-black'>
                <div>
                  <img className='w-52 lg:h-60 h-56 rounded-2xl shadow-2xl shadow-black' src={plant.photo} alt="" />
                </div>
                <div className='px-2'>
                  <h1 className='text-2xl font-bold text-center slackey mt-2.5 text-white text-shadow-md text-shadow-black'>{plant.PlantName}</h1>
                  <h1 className='text-[17px] font-medium text-green-700 eczar'>Category:{plant.category}</h1>
                  <p className='text-[17px] font-medium text-black eczar'>Need to water:{plant.water}</p>
                  <p className='text-[17px] font-medium text-black eczar'>Plant Condition: <br/><span className='text-green-800 '>{plant.health}</span> </p>
                  <p className='text-[17px] font-medium text-black eczar'>The plant needs <span className='text-green-800'>{plant.care}</span> care</p>
                  <div className='mx-auto text-center items-center'>
                    <button className='btn bg-green-700 my-2 text-white ' onClick={()=>handleDetails(plant._id)}>View Details</button>
                  </div>
                  
                </div>
            </div>))
           }          
      </div>
     
     
     <h1  className='text-3xl font-bold lobster text-center text-green-700 mb-7 mt-15'>Helpful Plant Care Tips</h1>
     
      <Swiper
      id='swiper'
        effect={'cards'}
        grabCursor={true}
        modules={[EffectCards]}
        className="mySwiper overflow-hidden"
      >
        <SwiperSlide><div className=''>
        <img className='  shadow-2xl ' src="https://i.ibb.co/nMQscVT5/Screenshot-2025-05-21-191004.png" alt="" />
        <div className='text-center'>
         
          <p className='sm:text-[15px] text-[13px] font-semibold lg:text-[22px] mt-3 lg:mt-7 lg:px-5  '>Water only when the topsoil is dry—too much water can lead to root rot, while too little may stunt growth.</p>
        </div>
      </div></SwiperSlide>
        <SwiperSlide><div className=''>
        <img className=' shadow-2xl ' src="https://i.ibb.co/nMQscVT5/Screenshot-2025-05-21-191004.png" alt="" />
        <div className='  text-center'>
        
          <p className='sm:text-[15px] text-[13px] font-semibold lg:text-[22px] mt-3 lg:mt-7 lg:px-5'>Place your plant where it gets the right amount of light—some need sun, others prefer shade.</p>
        </div>
      </div></SwiperSlide>
        <SwiperSlide><div className=''>
        <img className=' shadow-2xl ' src="https://i.ibb.co/nMQscVT5/Screenshot-2025-05-21-191004.png" alt="" />
        <div className='  text-center'>
          
          <p className='sm:text-[15px] text-[13px] font-semibold lg:text-[22px] mt-3 lg:mt-7 lg:px-5'>Wipe dust off the leaves often to help the plant breathe and absorb light better, while reducing pests.</p>
        </div>
      </div></SwiperSlide>
        <SwiperSlide><div className=''>
        <img className=' shadow-2xl ' src="https://i.ibb.co/nMQscVT5/Screenshot-2025-05-21-191004.png" alt="" />
        <div className='  text-center'>
         
          <p className='sm:text-[15px] text-[13px] font-semibold lg:text-[22px] mt-3 lg:mt-7 lg:px-5'>Use a pot with good drainage and repot when roots outgrow it to give your plant more space and fresh soil.</p>
        </div>
      </div></SwiperSlide>
        
      </Swiper>
     
      <h1 className='text-center rubik-dirt text-4xl text-emerald-900 text-shadow-2xs mt-16 text-shadow-black shadow-2xl p-3 shadow-amber-50'>FAQ SECTION</h1>
        <div className='mx-11 my-11 md:grid md:grid-cols-3 flex  flex-col-reverse    gap-5 items-center'>
          
          <div className="join join-vertical bg-base-100 md:col-span-2 p-6 rounded-2xl ">
            <div className="collapse collapse-arrow join-item border-base-300 border">
              <input type="radio" name="my-accordion-4" defaultChecked />
            <div className="collapse-title font-semibold">How do I create an account?</div>
                <div className="collapse-content text-sm">Click the "Log in" button in the top right corner and at the bottom of that page you will find link for registration , follow the registration process.</div>
                </div>
            <div className="collapse collapse-arrow join-item border-base-300 border">
              <input type="radio" name="my-accordion-4" />
            <div className="collapse-title font-semibold">I forgot my password. What should I do?</div>
              <div className="collapse-content text-sm">Click on "Forgot Password" on the login page and follow the instructions sent to your email.</div>
              </div>
             <div className="collapse collapse-arrow join-item border-base-300 border">
              <input type="radio" name="my-accordion-4" />
            <div className="collapse-title font-semibold"> How i can see my added plants?</div>
              <div className="collapse-content text-sm">if you are loged in then go to my plants section and if noy then login ad go to that section</div>
              </div>
             <div className="collapse collapse-arrow join-item border-base-300 border">
              <input type="radio" name="my-accordion-4" />
            <div className="collapse-title font-semibold">I How can I add an plant from your website?</div>
              <div className="collapse-content text-sm">Click on the add plant section if you are not login then login . then you can add your plant</div>
              </div>
              
            <div className="collapse collapse-arrow join-item border-base-300 border">
               <input type="radio" name="my-accordion-4" />
            <div className="collapse-title font-semibold">How do I update my plant information?</div>
                <div className="collapse-content text-sm">Go to my plant section update your desired information and click on update .</div>
                </div>
            </div>
          <div>
            <img className='mx-auto lg:h-96 rounded-2xl' src="https://i.ibb.co/W4pdGvq0/Screenshot-2025-05-14-203028.png" alt="" />
          </div>
        </div>
        
     
     
      
   </div>
     
        
   
    
    
     
   </>


          
             
       
    );
};

export default Home;
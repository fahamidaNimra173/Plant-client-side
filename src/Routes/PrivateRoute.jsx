import React, { use,  } from 'react';
import { AuthContext } from '../AuthContext';
import { Navigate, useLocation } from 'react-router';

const PrivateRoute = ({children}) => {
    const {user,loading}=use(AuthContext)
    const location=useLocation();
    console.log(location)
    if(loading){
        return <div className='flex justify-center'><span className="loading max-w-full mx-auto loading-ring loading-xl"></span></div>
        
    }
    if(!user){
        return <Navigate state={location?.pathname} to='/login'></Navigate>
    }
    return children
};

export default PrivateRoute;



 
    
   
   
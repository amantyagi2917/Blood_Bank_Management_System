// import React ,{ useEffect} from 'react'
// import {useDispatch} from 'react-redux'
// import API from '../../services/API';
// import {Navigate} from 'react-router-dom'
// import { getCurrentUser } from '../../redux/features/auth/authActions';

// const ProtectedRoute = ({children}) => {
//     const dispatch = useDispatch();

//     //get current user
//     const getUser= async()=>{
//         try{
//             const {data} = await API.get('auth/current-user');
//             if(data?.success){
//                 dispatch(getCurrentUser(data));
//             }
//         }catch(error){
//             localStorage.clear();
//             console.log(error)
//         }
//     }
    
//     useEffect(()=>{
//         getUser();
//     })

//     if(localStorage.getItem('token')){
//         return children
//     }else{
//         return <Navigate to='/login'/>
//     }
// }

// export default ProtectedRoute

import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import API from "../../services/API";
import { Navigate } from "react-router-dom";
import { getCurrentUser } from "../../redux/features/auth/authActions";

const ProtectedRoute = ({ children }) => {
  const dispatch = useDispatch();
  const [isAuth, setIsAuth] = useState(null); // null = loading

  const getUser = async () => {
    try {
      const { data } = await API.get("/auth/current-user");
      if (data?.success) {
        dispatch(getCurrentUser(data.user));
        setIsAuth(true);
      }
    } catch (error) {
      localStorage.clear();
      setIsAuth(false);
    }
  };

  useEffect(() => {
    if (localStorage.getItem("token")) {
      getUser();
    } else {
      setIsAuth(false);
    }
  }, []); // ✅ important

  if (isAuth === null) return <p>Loading...</p>;

  return isAuth ? children : <Navigate to="/login" />;
};

export default ProtectedRoute;

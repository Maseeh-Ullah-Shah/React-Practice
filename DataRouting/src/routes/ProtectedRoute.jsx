import React, { useContext } from 'react'
import { Auth } from '../context/AuthContext'
import { Navigate, Outlet, useNavigate } from 'react-router';

const ProtectedRoute = () => {
  const navigate = useNavigate();
  const {loggedInUser} =  useContext(Auth);
  if(!loggedInUser){
    return <Navigate to={"/"}  />
  }
  return <Outlet />
}

export default ProtectedRoute

import React, { useContext } from 'react'
import { Auth } from '../context/AuthContext'
import { Outlet, useNavigate } from 'react-router';

const ProtectedRoute = () => {
  const navigate = useNavigate();
  const {loggedInUser} =  useContext(Auth);
  if(!loggedInUser){
    return navigate("/")
  }
  return <Outlet />
}

export default ProtectedRoute

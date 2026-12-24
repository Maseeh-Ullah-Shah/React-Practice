import React from 'react'

const UserCard = ({users}) => {
  return (
    <div className='p-4 bg-white rounded-xl flex flex-col gap-2'>
      <div className='h-60 w-60 rounded-lg'>
        <img
        className='h-full w-full rounded-lg overflow-hidden '
        src={users.image} alt="" />
      </div>
      <p>Name:{users.name}</p>
      <p>Email:{users.email}</p>
    </div>
  )
}

export default UserCard

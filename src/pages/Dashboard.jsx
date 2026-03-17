import React, { use, useState } from 'react'
import { user } from '../components/authContext';
import Loading from './Loading';

const Dashboard = (data) => { 
  return (
    <div>{user?.id}</div>
  )
}

export default Dashboard
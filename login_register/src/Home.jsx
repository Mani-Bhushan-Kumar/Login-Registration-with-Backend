import React, { useEffect } from 'react';
import axios from 'axios';

function Home() {
    axios.defaults.withCredentials = true;
    useEffect(() => {
        axios.get('http://localhost:3001/home')
            .then(result => {
                console.log(result);
                if(result.data !== "Success"){
                    //navigate('/login');
                } 
            },[])
            .catch(err => console.log(err));
    })
  return (
    <div>
      <h1>Hi, I'm Home Page, I want my own real homepage for a long time now!</h1>
    </div>
  )
}

export default Home

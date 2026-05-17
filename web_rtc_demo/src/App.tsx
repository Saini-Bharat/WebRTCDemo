import React, { useEffect, useState } from 'react';
import './App.css';
import Action from './Pages/Action';


const App = () =>  {

const [counter, setCounter] =useState(true);

  return (
    <Action  counter={counter}/>
  );
}


useEffect(() => {
  return (

  )
}, [counter])


export default App;

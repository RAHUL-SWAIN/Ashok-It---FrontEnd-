import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Homepage from './Homepage';
import Firstpage from './Firstpage';
import Secondpage from './Secondpage';
import Errorpage from './Errorpage';
// import './App.css' ;


function Indexpage() {
  return (
    <div>
    <BrowserRouter>
        <Routes>
           <Route path="/" element={<Homepage />}></Route>
           <Route path="/firstpage" element={<Firstpage />}></Route>
           <Route path="/secondpage" element={<Secondpage />}></Route>
           <Route path="*" element={<Errorpage />}></Route>
        </Routes>
    </BrowserRouter>
         
    </div>
  )
}

export default Indexpage
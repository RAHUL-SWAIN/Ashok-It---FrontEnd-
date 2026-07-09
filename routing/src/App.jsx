import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css' ;
import Homepage from './Components/Routing/Homepage';
import Firstpage from './Components/Routing/Firstpage';
import Secondpage from './Components/Routing/Secondpage';
import Errorpage from './Components/Routing/Errorpage';
import Indexpage from './Components/Routing/Indexpage';

function App() {
  

  return (
    <>
    {/* <BrowserRouter>
        <Routes>
           <Route path="/" element={<Homepage />}></Route>
           <Route path="/firstpage" element={<Firstpage />}></Route>
           <Route path="/secondpage" element={<Secondpage />}></Route>
           <Route path="*" element={<Errorpage />}></Route>
        </Routes>
    </BrowserRouter> */}
      {/* <Homepage /> */}
      <Indexpage />
    </>
  )
}

export default App;

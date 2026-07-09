import logo from "./logo.svg";
import "./App.css";
import { LoginComponent } from "./pages/login/login.component";
import Dashboard from "./pages/Dashboard";
import { StyleDemoContent } from "./pages/login/form validation";
import { ValidationComponent } from "./pages/login/validation";
import { NasaComponent } from "./component/nasa-component/nasa.component";
import { FakeStore } from "./component/nasa-component/fakestore.component";
import { PostApi } from "./component/nasa-component/postapi";
import {PutApi} from "./component/nasa-component/PutApi";
import GetMethod from "./component/nasa-component/GetMethod";


function App() {
  return (
    <>
      
      {/* <LoginComponent /> */}
      {/* <Dashboard /> */}
      {/* < StyleDemoContent /> */}
      {/* <ValidationComponent /> */}
      
      {/* {<NasaComponent />} */}
      {/* <FakeStore /> */}
      {/* <GetMethod /> */}
      <PostApi />
    {/* /  <PutApi /> */}
    
    </>
  );
}

export default App;

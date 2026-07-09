import { useEffect, useState } from "react";
import { PutApi } from "./PutApi";
import Popup from "reactjs-popup";
import 'reactjs-popup/dist/index.css';


export function NasaComponent(){

    const [mars , setMars ] = useState([]);

   
      

    useEffect(()=>{
        fetch("https://api.nasa.gov/mars-photos/api/v1/rovers/curiosity/photos?sol=1000&api_key=DEMO_KEY")
        .then(response=>{
            return response.json();
        })
        .then((data)=>{
            setMars(data.photos)
        })
    },[])

    return(
        <div className="container-fluid mt-4">
            <h1 className="text-center mb-4"><b><u> Mars Rovers Photos </u></b></h1>
            <table className="table table-hover">
               <thead>
                    <tr>
                        <th>Photos Id </th> 
                        <th>Preview </th>
                        <th>Camera</th>
                        <th>Camera Name</th>
                        <th>Rovers</th>
                        
                    </tr>
               </thead>
               <tbody>
                {
                    mars.map(item=>
                        <tr key={item.id}>
                            <td>{item.id}</td>
                            <td>
                                <img src={item.img_src} width="100" height="100" />
                            </td>
                            <td>{item.camera.name}</td>
                            <td>{item.camera.full_name}</td>
                           
                            <td>{item.rover.status}</td>


                            <td >
                               <Popup trigger={ <button className="btn btn-success"><span className="bi bi-pen-fill"></span></button>}>
                                
                                    position ="left center"
                                    <div>Edit Here</div>
                                    <button type="submit">Send</button>

                                   
                                    
                               </Popup>
                               
                            </td>
                        </tr>
                    )
                }

               </tbody>
            </table>

        </div>
    );
}
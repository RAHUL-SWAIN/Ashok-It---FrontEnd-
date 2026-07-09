import { useEffect, useState } from "react";
import './fakestore.component.css';


export function FakeStore(){

    const [fakeapi ,setFakeApi ] = useState([]);
    
    useEffect(()=>{
        fetch("https://fakestoreapi.com/products")
        .then(response=>{
            return response.json();
        })
        .then((data)=>{
            setFakeApi(data)
        })
    })
    return(
        <div className="container-fluid mt-4">
            <h1 className="text-center text-danger mb-4"><b><u>Fake Store API</u></b> </h1>
           <div className="d-flex flex-wrap ">
            {
                fakeapi.map(item=>
                <div className="card m-2 p-2" id="card">
                    <img src={item.image} className="card-img-top" height="200" />

                    <div className="card-body">
                        <dl>
                            <dt>Title</dt>
                                <dd>{item.title}</dd>
                            <dt>Category</dt>
                                <dd>{item.category}</dd>
                            <dt>Price</dt>
                                <dd>{item.price}</dd>
                                
                           
                        </dl>      
                    </div>
                     <button className="btn btn-success"><span className="bi bi-pen-fill">

                            

                     </span>
                     </button>
                </div>

                )
            }
           </div>
        </div>
    );
}
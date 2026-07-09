import React, { useEffect, useState } from 'react'

function GetMethod() {

    const [data1 , setData1 ] =useState([]);

    useEffect(()=>{
        fetch("https://jsonplaceholder.typicode.com/posts")
            .then(respone=>{
                return respone.json();
            })
            .then((data)=>{
                setData1(data);
            })
    },[]);

    function handleClick (e) {
        e.target.value ;
    }


  return (
    <div className='container-fliuid'>
        <h1 className='text-center'><b><u>GET METHOD</u></b></h1>
        <table className='table table-hover'>
            <thead>
              <tr>
                 <th>ID</th>
                 <th>Title</th>
                 <th>Body</th>
                 <th>Edit</th>
              </tr>
            </thead>
            <tbody>
                {
                    data1.map(info=>
                      <tr key={info.id}>
                          <td>{info.id}</td>
                          <td>{info.title}</td>
                          <td>{info.body}</td>

                          <td>
                          <button type='submit' className="btn btn-success"><span className="bi bi-pen-fill" onClick={handleClick } ></span></button>
                          

                          



                          </td>
                        
                      </tr>
                    )
                }
            </tbody>
        </table>

    </div>
  )
}

export default GetMethod;
import React, { useEffect, useState } from 'react'

function PutApi() {
    const [puts , setPuts ] = ([]);
    const [formdata ,setFormdata ] = useState({
        userId:"",
        title:"",
        body:""
    });

    useEffect(()=>{
        fetch("https://jsonplaceholder.typicode.com/posts")    
            .then((response)=>response.json())
            .then((data)=>setPuts(data))
            .catch((error)=> console.error("error fetching :",error))
    },[]);

    const handleChnage = (e) =>{        
        setFormdata({...formdata, [e.target.name]: e.target.value})
    };

    const handleSubmit=(e)=>{
        e.preventDefault();

        const postId = formdata.userId;
       fetch(`https://jsonplaceholder.typicode.com/posts/${postId}`,{
        method:'PUT',
        body:JSON.stringify(formdata),
        headers:{
            'Content-type':'application/json; charset=UTF-8',
        },
       })
       .then((response)=> response.json())
       .then((json)=>console.log(json));
    };

  return (
    <div>
      <h1>Update Api</h1>
      <div>
      <form onSubmit={handleSubmit}>
        <div className='form-control'>
            <lable>UserId</lable>
            <input type='text' name='userId' className='form-control' value={formdata.userId} onChange={handleChnage} />
        </div>
        <div className='form-control'>
            <lable>Title</lable>
            <input type='text' name='title' className='form-control' value={formdata.title} onChange={handleChnage} />
        </div>
        <div className='form-control'>
            <lable>Body</lable>
            <input type='text' name='body' className='form-control' value={formdata.body} onChange={handleChnage} />
        </div>
        <button type='submit' className='btn btn-success'>Update Here</button>
      </form>
      </div>
    </div>
  )
}

export default PutApi;
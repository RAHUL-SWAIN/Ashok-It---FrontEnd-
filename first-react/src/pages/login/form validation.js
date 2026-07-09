import { useState } from "react";

export function StyleDemoContent() {

    const [styleObject , setStyleObjet]=useState({border:"",boxShadow:""})
   const [userError,setUserError]= useState("");

    function handleUserName(e){
        if(e.target.value.charCodeAt(0)>=65 && e.target.charCodeAt(0) <=90){
            setStyleObjet({
                border:'2px solid red',
                boxShadow:'2px 2px 3px green'
            })
            setUserError("");
            }else{
                setStyleObjet({
                    border:'2px solid red',
                    boxShadow:'2px 2px 3px green'
                });
                setUserError("Name must be start upper case")
            }
        }
   
  
  
    return (
    <div className="container-fluid">
    <h2>Register Here </h2>
    <dl>
        <dt>User Name</dt>
            
            <dd><input type="text" style={styleObject} onBlur={handleUserName} /></dd>
            <dd className="text-danger">{userError}</dd>
    </dl>
    </div>
  );
}

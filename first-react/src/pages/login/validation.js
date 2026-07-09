import { useState } from "react";

export function ValidationComponent() {
  const [userName, setUserName] = useState("");
  const [userError, setUserError] = useState("");
  const [cityName, setCityName] = useState("");
  const [cityError, setCityError] = useState("");

  function handleUserName(e) {
    setUserName(e.target.value);
  }

  function SubmitClick() {
    if (userName === "") {
      setUserError("User Name Require ! ");
    } else {
      document.write("Hello ! " + userName + " your city is " + cityName);
    }
    if(cityName=="notcity"){
        setCityError("Please Select your city")
    }
  }
  function handleUserBlur() {
    if (userName === "") {
      setUserError("Uesr Name Require ! ");
    } else {
      setUserError("");
    }
  }
  function hanldeUserKeyUp() {
    if (userName === "") {
      setUserError("User Name Require must  ! ");
    } else {
      setUserError("");
    }
  }
  function CityChanged(e) {
    if (e.target.value == "notcity") {
      setCityError("Please Select City");
    } else {
      setCityName(e.target.value);
      setCityError("");
    }
  };
  function UserFocus(){
    setUserError("Name is Mandetory !");
  }

  return (
    <div className="container-fluid">
      <h2>Register User</h2>
      <dl>
        <dt>User Name</dt>
        <dd>
          <input
            type="text"
            onFocus={UserFocus}
            onKeyUp={hanldeUserKeyUp}
            onBlur={handleUserBlur}
            onChange={handleUserName}
          />
        </dd>
        <dd className="text-danger">{userError}</dd>
        <dt>Select City</dt>
        <dd>
          <select onChange={CityChanged}>
            <option value="notcity">select City</option>
            <option value="Delhi">Delhi</option>
            <option value="Hyd">Hyd</option>
            <option value="chennai">Chennai</option>
          </select>
        </dd>
        <dd className="text-danger">{cityError}</dd>
        <button onClick={SubmitClick}>Submit</button>
      </dl>
    </div>
  );
}

import "./login.component.css";
import Button from "../../component/Button";
import Input from "../../component/Input";
import { useState } from "react";

import Heading from "../../component/Heading";

const initialErrors = {
  userIdError: "",
  passwordError: "",
  emailError:"",
};

export function LoginComponent() {
  const [userId, setUserId] = useState("");
  const [password, setPassword] = useState("");
  const [email , setEmail] = useState("");
  const [errors, setErrors] = useState(initialErrors);
  const [style , setStyle ]  = useState({border :"" ,boxShdow:""});

  const handleInputChange = (e) => {
    const val = e.target.value;
    if (/[^a-zA-Z0-9]/.test(val) || val.length === 0) {
      setStyle({border:"2px slid red",boxShadow:"2px 2px 3px red"})
      setErrors({ ...errors, userIdError: "Incorrect userId" });
      
    } else {
      setStyle({border:"2px solid green",boxShdow:"2px 2px 3px green"})
      setErrors({ ...errors, userIdError: "" });
      
    }
    setUserId(val);
  };

  const handlePasswordChange = (e) => {
    const val = e.target.value;
    if (/[^a-zA-Z0-9]/.test(val) || val.length === 0) {
      setErrors({ ...errors, passwordError: "Incorrect Password" });
    } else {
      setErrors({ ...errors, passwordError: "" });
    }
    setPassword(val);
  };
  const handleEmailChange = (e) => {
    const val = e.target.value;
    if (/[^a-zA-Z0-9]/.test(val) || val.length === 0) {
      setErrors({ ...errors, emailError: "Incorrect Email" });
    } else {
      setErrors({ ...errors, emailError: "" });
    }
    setEmail(val);
  };
  const handleSubmit1 = () => {
    console.log("fgfgfgfgg", userId, password,email);
  };

  return (
    <div className="container-fluid" id="form-container">
      <form>
        <Heading headingLevel="h2">Sign In</Heading>
        <h2>
          <span className="bi bi-person-fill"></span>User Account
        </h2>
        <div className="mb-2">
          <Input
            label="User Id"
            type="text"
            style={style}
            onChange={handleInputChange}
            value={userId}
            name="userId"
          />
          <p className="text-danger">{errors.userIdError}</p>
        </div>

        <div className="mb-2">
          <Input
            label="password"
            type="password"
            onChange={handlePasswordChange}
            value={password}
            name="password"
          />
          <p className="text-danger">{errors.passwordError}</p>
        </div>

        <div className="mb-2">
          <Input
            label="email"
            type="email"
            onChange={handleEmailChange}
            value={email}
            name="password"
          />
          <p className="text-danger">{errors.emailError}</p>
        </div>

        <div className="mb-2">
          <Button
            buttonType="primary"
            clickHandler={handleSubmit1}
            type="button"
          >
            Login
          </Button>
        </div>
      </form>
    </div>
  );
}

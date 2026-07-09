import { useEffect, useState } from "react";

export function PostApi() {
  const [posts, setPosts] = useState([]);
  const [formValues, setFormValues] = useState({
    userId: "",
    title: "",
    body: "",
  });

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then((response) => response.json())
      .then((data) => setPosts(data))
      .catch((error) => console.error("Error fetching data:", error));
  }, []);

  const handleChange = (e) => {
    setFormValues({ ...formValues, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    fetch("https://jsonplaceholder.typicode.com/posts", {
      method: "POST",
      body: JSON.stringify(formValues),
      headers: {
        "Content-type": "application/json; charset=UTF-8",
      },
    })
      .then((response) => response.json())
      .then((json) => console.log(json));
  };

  const handleUpdate= (e) => {
     e.preventDefault();
     fetch("https://jsonplaceholder.typicode.com/posts/1",{
          method : 'PUT',
          body : JSON.stringify(formValues),
          
     }) 
     .then((response)=> response.json())  
     .then((json) => console.log(json) ) 
  }

  return (
    <div className="container-fluid">
      <h2>Post Method</h2>
      <div>
        <div>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>User ID:</label>
              <input
                type="text"
                name="userId"
                className="form-control"
                onChange={(e) => handleChange(e)}
              />
            </div>
            <div className="form-group">
              <label>Title:</label>
              <input
                type="text"
                name="title"
                className="form-control"
                onChange={(e) => handleChange(e)}
              />
            </div>
            <div className="form-group">
              <label>Body:</label>
              <input
                type="text"
                name="body"
                className="form-control"
                onChange={(e) => handleChange(e)}
              />
            </div>
            <button type="submit" className="btn btn-success">
              Send
            </button>
            <button type="submit" className="btn btn-primary" onClick={handleUpdate}>
              Update
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

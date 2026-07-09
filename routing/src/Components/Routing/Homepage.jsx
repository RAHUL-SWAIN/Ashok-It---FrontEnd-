import React from 'react'
import { Link } from 'react-router-dom';

function Homepage() {
  return (
    <div>
      <h1>Home</h1>
        <p>Homepage</p>
      <div>
          <Link to="/firstpage">FirstPage</Link>
      </div>
      <div>
          <Link to="/secondpage">SecondPage</Link>
      </div>

    </div>
  )
}

export default Homepage;
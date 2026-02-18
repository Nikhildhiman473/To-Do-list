import React, { useState } from "react";
import "./App.css";

function App() {
  // User object in state
  const [user, setUser] = useState({
    username: "john_doe",
    email: "john@example.com",
    age: 25,
  });

  // Update only username
  const updateUsername = () => {
    setUser((prevUser) => ({
      ...prevUser,              // keep existing properties
      username:"nikhil", // update only username
    }));
  };

  return (
    <div className="container">
      <div className="card">
        <h1>User Profile</h1>

        <div className="info">
          <p><strong>Username:</strong> {user.username}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Age:</strong> {user.age}</p>
        </div>

        <button onClick={updateUsername}>
          Update Username
        </button>
      </div>
    </div>
  );
}

export default App;

import React from 'react';

const Models = ({age, setAge}) => {

    const data = {
    name: "Dhaka",
    age: 500
  }
    return (
        <div>
            Model Component
            <h2>Name: {name}</h2>
            <p>Age: {age}</p>

            <button onClick={() => setAge(400)}>Send age to App</button>
        </div>
    );
};

export default Models;
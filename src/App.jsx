import React from 'react'
import UserCard from './UserCard'

export default function App() {

  const users = [
    {
      name: "Gouthami",
      age: 24,
      city: "Hyderabad",
      mobile: 9876543210,
      email: "gouthami01@gmail.com",
      occupation: "Full Stack Developer",
      address: "Hyderabad, Telangana",
    },
    {
      name: "Soumya",
      age: 25,
      city: "Saleem",
      mobile: 9182736450,
      email: "soumya@gmail.com",
      occupation: "Software Developer",
      address: "Saleem, Tamilnadu", 
    },
    {
      name: "Mounika",
      age: 23,
      city: "Chennai",
      mobile: "9812763450",
      email: "mounika@gmail.com",
      occupation: "Front-end",
      address: "Nagar, Chennai",
    },
    {
      name: "Vineela",
      age: 25,
      city: "Banglore",
      mobile: 9876501234,
      email: "vineela@gmail.com",
      occupation: "Web Developer",
      address: "Electronic City, Banglore",
    },
    {
      name: "Sahithi",
      age: 24,
      city: "Coimbatore",
      mobile: 9120874563,
      email: "sahithi@gmail.com",
      occupation: "Testing",
      address: "Coimbatore, Tamilnadu",
    }
  ];
  return (
    <div className='container'>
      <h1>User Information</h1>
       <div className='cards'>
        {users.map((user, index) => (
          <UserCard name={user.name}
          age={user.age}
          city={user.city}
          mobile={user.mobile}
          email={user.email}
          occupation={user.occupation}
          address={user.address}/>
        ))}
       
       </div>

    </div>
  );
}

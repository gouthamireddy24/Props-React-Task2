import React from 'react'

export default function UserCard(props) {
  return (
    <div className='user-card'>
        
        <h2>Name: {props.name}</h2>
        <hr/>

        <p><b>Age: </b> {props.age} </p>
        <p><b>City: </b> {props.city} </p>
        <p><b>Mobile: </b> {props.mobile} </p>
        <p><b>Email: </b> {props.email} </p>
        <p><b>Occupation: </b> {props.occupation} </p>
        <p><b>Address: </b> {props.address} </p>
    </div>
  )
}

import React from 'react'

const  Card=(props) => {
  console.log(props);



  return (
    <div>
            <div className="card">
        <img src={props.img}></img>
        <h1>{props.user}</h1>
        <p>Hello I'm Utkarsh and I love coding ;) </p>
        <button>View Profile</button>
        </div>
      
    </div>
  )
}


export default Card

import React from 'react'

const Card = (props) => {

  return (
      <div className="card">
        <img src={props.img} alt="" />
        <h1>{props.user}</h1>
        <p> Pariatur ipsum iusto omnis aut necessitatibus enim ipsam quod, quae quidem id deserunt deleniti saepe eligendi temporibus tenetur vel iste. Excepturi nesciunt dolorum distinctio officia.</p>
        <button>View Profile</button>
      </div>
  )
}

export default Card

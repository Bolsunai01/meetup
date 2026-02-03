import React from 'react'
import s from './MeetupDetail.module.css'

function MeetupDetail(props) {
  return (
    <section className={s.detail}>
        <h2>{props.title}</h2>
        <img src={props.image} alt={props.title} />
        <address>{props.address}</address>
        <p>{props.description}</p>
    </section>
  )
}

export default MeetupDetail
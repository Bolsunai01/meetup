import NewMeetupForm from '@/components/meetups/NewMeetupForm'
import React from 'react'

function NewMeetup() {
    const addMeetupHandler = (meetup) => {
        console.log(meetup);
        
    }
  return (
    <div>
        <NewMeetupForm onAddMeetup={addMeetupHandler} />
    </div>
  )
}

export default NewMeetup
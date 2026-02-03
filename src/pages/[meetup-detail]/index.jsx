import MeetupDetail from '@/components/meetups/MeetupDetail'
import React from 'react'

function MeetupDetailPage() {
	return (
		<MeetupDetail
			id='m1'
			image='https://plus.unsplash.com/premium_photo-1666277012916-1c1c7bc88122?q=80&w=2069&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
			address='Come address 5'
			title='A first meet-up'
			descriptions='Some description'
		/>
	)
}

export default MeetupDetailPage

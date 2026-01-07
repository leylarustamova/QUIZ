import React from 'react'
import Access from './Access'
import Certificate from './Certificate'
import Result from './Result'
import '../styles/studentPage.scss'

const StudentProfile = () => {
  return (

    <React.Fragment>
        <Access/>
        <Certificate/>
        <Result/>
    </React.Fragment>
  )
}

export default StudentProfile
import React from 'react'
import Preview from '../components/Preview'
import Steps from '../components/Steps'
import { useState } from 'react'


function Form() {

  const[userInput,setUserInput]=useState({
    personalDetails:{
      name:"",
      jobTitle:"",
      location:"",
      email:"",
      phone:"",
      gitHub:"",
      linkedIn:"",
      portfolio:""
    },
    educationDetails:{
      course:"",
      college:"",
      university:"",
      year:""
    },
    experience:{
      job:"",
      company:"",
      location:"",
      duration:""
    },
    skills:[],
    summary:""



  })

  //the finish button to click it only views the resume part only
const[finish,setFinish]=useState(false)

const[resumeId,setResumeId]=useState()



  return (
    <div>
      <div className='row p-5'>
        {finish? <div className='row'>
          <div className='col-3'></div>
          <div className='col-8'>
            <Preview userInput={userInput} finish={finish} resumeId={resumeId} setUserInput={setUserInput}/>
          </div>
          <div className='col-1'></div>
        </div>:

        <div className='row p-5'>
          <div className='col-6'>
            <Steps userInput={userInput} setUserInput={setUserInput} setFinish={setFinish} setResumeId={setResumeId}/>
          </div>
          <div className='col-6'>
            <Preview userInput={userInput}/>
          </div>
        </div>}

      </div>
      
    </div>
  )
}

export default Form

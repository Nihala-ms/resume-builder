import React, { useEffect, useState } from 'react'
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import { FaEdit } from 'react-icons/fa';
import TextField from '@mui/material/TextField';





function Edit({resumeId}) {
  console.log(resumeId);
  
  //
  const[userInput,setUserInput]=useState({})
  const[userSkill,setUserSkill]=useState("")

  const style = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: 600,
    maxHeight: '80vh',
    overflowY: 'auto',
    bgcolor: 'background.paper',
    border: '2px solid #000',
    boxShadow: 24,
    p: 4,
  };
// modal ststes
  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

//getEditResumeDetails
  const getEditResumeDetails=async()=>{
    try{
      const result=await getAResumeApi(resumeId)
      console.log(result);
      
    }
    catch(err){
      console.log(err);  
    }
  }

  useEffect(()=>{
    getEditResumeDetails()
  },[])

  //addSkill
  const addSkill = (userSkill) => {
    if (userSkill) {
      if (userInput.skills.includes(userSkill)) {
        alert('skill already exist')
      }
      else {
        setUserInput({ ...userInput, skills: [...userInput.skills, userSkill] })
      }
    }
  }
  //removeskills
  const removeSkill = (skill) => {
    setUserInput({ ...userInput, skills: userInput.skills.filter(item => item != skill) })
  }

  return (
    <div>
      <button className='btn text-primary fs-2' onClick={handleOpen}><FaEdit /></button>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Typography id="modal-modal-title" variant="h6" component="h2">
            Edit Details
          </Typography>
          <Typography id="modal-modal-description" sx={{ mt: 2 }}>
            <div>
              <h3>Personal Details</h3>
              <div className='d-flex row p-3'>
                <TextField id="standard-basic" label="Full Name" variant="standard" value={userInput?.personalDetails?.name} />
                <TextField id="standard-basic" label="Job Title" variant="standard" value={userInput?.personalDetails?.jobTitle}/>
                <TextField id="standard-basic" label="Location" variant="standard"  value={userInput?.personalDetails?.location}/>
              </div>
            </div>
            <div>
              <h3>Contact Details</h3>
              <div className='d-flex row p-3'>
                <TextField id="standard-basic" value={userInput?.personalDetails?.email} label="Email" variant="standard" />
                <TextField id="standard-basic" value={userInput?.personalDetails?.phone} label="Phone Number" variant="standard" />
                <TextField id="standard-basic" value={userInput?.personalDetails?.gitHub} label="Github Profile Link" variant="standard" />
                <TextField id="standard-basic" value={userInput?.personalDetails?.linkedIn} label="LinkedIn Profile Link" variant="standard" />
                <TextField id="standard-basic" value={userInput?.personalDetails?.portfolio} label="Portfolio Link" variant="standard" />
              </div>
            </div>
            <div>
              <h3>Education Details</h3>
              <div className='d-flex row p-3'>
                <TextField id="standard-basic" value={userInput?.educationDetails?.course} label="Course Name" variant="standard" />
                <TextField id="standard-basic" value={userInput?.educationDetails?.college} label="College Name" variant="standard" />
                <TextField id="standard-basic" value={userInput?.educationDetails?.university} label="University" variant="standard" />
                <TextField id="standard-basic" value={userInput?.educationDetails?.year} label="Year of Passout" variant="standard" />
              </div>
            </div>
            <div>
              <h3>Professional Details</h3>
              <div className='d-flex row p-3'>
                <TextField id="standard-basic" value={userInput?.experience?.job} label="Job or Intership" variant="standard" />
                <TextField id="standard-basic" value={userInput?.experience?.company} label="Company Name" variant="standard" />
                <TextField id="standard-basic" value={userInput?.experience?.location} label="Location" variant="standard" />
                <TextField id="standard-basic" value={userInput?.experience?.duration} label="Duration" variant="standard" />
              </div>
            </div>
            <h3>Skills</h3>
            <div className='d-flex justify-content-between align-items-center m-3'>
              <input type="text" className='form-control' placeholder='add skills' onChange={e=>setUserSkill(e.target.name)} value={userSkill} />
              <Button onClick={()=>addSkill(userSkill)} className='me-3' variant='text' sx={{ maxWidth: '40px' }}>Add</Button>
            </div>
            <h5>Added Skills:</h5>
            <div className='d-flex justify-content-between'>
              {userInput?.skills?.map(skill=>(<span className='btn btn-primary d-flex align-items-center justify-content-center'>{skill}<button onClick={()=>removeSkill(skill)} className='btn text-light'>x</button></span>))}

            </div>
            <div>
                      <h3>Professional Summary</h3>
                      <div className='d-flex row p-3 flex-wrap'>
                        <TextField

                          id="standard-multiline-static"
                          label="Write a short summary of yourself"
                          multiline
                          rows={4}
                          variant="standard"
                        />
            
                      </div>
                    </div>
          </Typography>
         <Button className='me-3' variant='text' sx={{ maxWidth: '40px' }}>Update</Button>

        </Box>
      </Modal>
    </div>
  )
}

export default Edit

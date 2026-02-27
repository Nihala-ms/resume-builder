import * as React from 'react';
import Box from '@mui/material/Box';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import Stack from '@mui/material/Stack';
import { addResumeAPI } from '../services/allAPI';
import Swal from 'sweetalert2';



function Steps({ userInput, setUserInput ,setFinish,setResumeId }) {
  console.log(userInput);

  //useref
  const usersKillsRef = React.useRef()

  //stepper steps
  const steps = ['Basic Information', 'Contact Details', 'Education Details', 'Work Experience', 'Skills & Certifications', 'Review & Submit'];

  const suggestionSkills = ['REACT', 'ANGULAR', 'UI/UX', 'PYTHON', 'NODE', 'EXPRESS', 'MONGODB', 'JAVASCRIPT'];

  //state
  const [activeStep, setActiveStep] = React.useState(0);
  const [skipped, setSkipped] = React.useState(new Set());

  //isstepoptional
  const isStepOptional = (step) => {
    return step === 1;
  };
  //isstepskipped
  const isStepSkipped = (step) => {
    return skipped.has(step);
  };

  const handleNext = () => {
    let newSkipped = skipped;
    if (isStepSkipped(activeStep)) {
      newSkipped = new Set(newSkipped.values());
      newSkipped.delete(activeStep);
    }

    setActiveStep((prevActiveStep) => prevActiveStep + 1);
    setSkipped(newSkipped);
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const handleSkip = () => {
    if (!isStepOptional(activeStep)) {
      // You probably want to guard against something like this,
      // it should never occur unless someone's actively trying to break something.
      throw new Error("You can't skip a step that isn't optional.");
    }

    setActiveStep((prevActiveStep) => prevActiveStep + 1);
    setSkipped((prevSkipped) => {
      const newSkipped = new Set(prevSkipped.values());
      newSkipped.add(activeStep);
      return newSkipped;
    });
  };

  const handleReset = () => {
    setActiveStep(0);
  };

  //addSkill
  const addSkill = (inputSkill) => {
    if (inputSkill) {
      if (userInput.skills.includes(inputSkill)) {
        alert('skill already exist')
      }
      else {
        setUserInput({ ...userInput, skills: [...userInput.skills, inputSkill] })
      }
    }
  }

  //removeskills
  const removeSkill = (skill) => {
    setUserInput({ ...userInput, skills: userInput.skills.filter(item => item != skill) })
  }

  const renderStepContent = (step) => {
    switch (step) {
      case 0: return (
        <div>
          <h3>Personal Details</h3>
          <div className='d-flex row p-3'>
            <TextField onChange={e => setUserInput({ ...userInput, personalDetails: { ...userInput.personalDetails, name: e.target.value } })} value={userInput.personalDetails.name} id="standard-basic" label="Full Name" variant="standard" />
            <TextField onChange={e => setUserInput({ ...userInput, personalDetails: { ...userInput.personalDetails, jobTitle: e.target.value } })} value={userInput.personalDetails.jobTitle} id="standard-basic" label="Job Title" variant="standard" />
            <TextField onChange={e => setUserInput({ ...userInput, personalDetails: { ...userInput.personalDetails, location: e.target.value } })} value={userInput.personalDetails.location} id="standard-basic" label="Location" variant="standard" />
          </div>
        </div>
      )
      case 1: return (
        <div>
          <h3>Contact Details</h3>
          <div className='d-flex row p-3'>
            <TextField onChange={e => setUserInput({ ...userInput, personalDetails: { ...userInput.personalDetails, email: e.target.value } })} value={userInput.personalDetails.email} id="standard-basic" label="Email" variant="standard" />
            <TextField onChange={e => setUserInput({ ...userInput, personalDetails: { ...userInput.personalDetails, phone: e.target.value } })} value={userInput.personalDetails.phone} id="standard-basic" label="Phone Number" variant="standard" />
            <TextField onChange={e => setUserInput({ ...userInput, personalDetails: { ...userInput.personalDetails, gitHub: e.target.value } })} value={userInput.personalDetails.gitHub} id="standard-basic" label="Github Profile Link" variant="standard" />
            <TextField onChange={e => setUserInput({ ...userInput, personalDetails: { ...userInput.personalDetails, linkedIn: e.target.value } })} value={userInput.personalDetails.linkedIn} id="standard-basic" label="LinkedIn Profile Link" variant="standard" />
            <TextField onChange={e => setUserInput({ ...userInput, personalDetails: { ...userInput.personalDetails, portfolio: e.target.value } })} value={userInput.personalDetails.portfolio} id="standard-basic" label="Portfolio Link" variant="standard" />
          </div>
        </div>
      )
      case 2: return (
        <div>
          <h3>Education Details</h3>
          <div className='d-flex row p-3'>
            <TextField onChange={e => setUserInput({ ...userInput, educationDetails: { ...userInput.educationDetails, course: e.target.value } })} id="standard-basic" label="Course Name" variant="standard" value={userInput.educationDetails.course} />
            <TextField onChange={e => setUserInput({ ...userInput, educationDetails: { ...userInput.educationDetails, college: e.target.value } })} id="standard-basic" label="College Name" variant="standard" value={userInput.educationDetails.college} />
            <TextField onChange={e => setUserInput({ ...userInput, educationDetails: { ...userInput.educationDetails, university: e.target.value } })} id="standard-basic" label="University" variant="standard" value={userInput.educationDetails.university} />
            <TextField onChange={e => setUserInput({ ...userInput, educationDetails: { ...userInput.educationDetails, year: e.target.value } })} id="standard-basic" label="Year of Passout" variant="standard" value={userInput.educationDetails.year} />
          </div>
        </div>


      )
      case 3: return (
        <div>
          <h3>Professional Details</h3>
          <div className='d-flex row p-3'>
            <TextField onChange={e => setUserInput({ ...userInput, experience: { ...userInput.experience, job: e.target.value } })} id="standard-basic" label="Job or Intership" variant="standard" value={userInput.experience.job} />
            <TextField onChange={e => setUserInput({ ...userInput, experience: { ...userInput.experience, company: e.target.value } })} id="standard-basic" label="Company Name" variant="standard" value={userInput.experience.company} />
            <TextField onChange={e => setUserInput({ ...userInput, experience: { ...userInput.experience, location: e.target.value } })} id="standard-basic" label="Location" variant="standard" value={userInput.experience.location} />
            <TextField onChange={e => setUserInput({ ...userInput, experience: { ...userInput.experience, duration: e.target.value } })} id="standard-basic" label="Duration" variant="standard" value={userInput.experience.duration} />
          </div>
        </div>

      )
      case 4: return (
        <div>
          <h3>Skills</h3>
          <Box sx={{ width: '100%' }}>
            <Stack spacing={2}>
              <input ref={usersKillsRef} type="text" className='form-control' placeholder='add skills' />
              <Button onClick={() => addSkill(usersKillsRef.current.value)} className='me-3' variant='text' sx={{ maxWidth: '40px' }}>Add</Button>
            </Stack>
            <div>
              <h5>Suggestions : </h5>
              <div className='d-flex flex-wrap justify-content-between'>
                {suggestionSkills.map(userSkill => (<Button onClick={() => addSkill(userSkill)} variant="outlined">{userSkill}</Button>))}
              </div>
            </div>

            <div>
              <h5>Added Skills : </h5>
              <div className='d-flex flex-wrap justify-content-between'>
                {userInput.skills.length > 0 ? userInput.skills.map((skill => (
                  <span className='btn btn-primary d-flex align-items-center justify-content-center'>{skill} <button className='btn text-light' onClick={() => removeSkill(skill)}>x</button></span>
                ))) : <p>nothing to display</p>}
              </div>
            </div>
          </Box>
        </div>

      )
      case 5: return (
        <div>
          <h3>Professional Summary</h3>
          <div className='d-flex row p-3 flex-wrap'>
            <TextField
              onChange={e => setUserInput({ ...userInput, summary: e.target.value })} value={userInput.summary}
              id="standard-multiline-static"
              label="Write a short summary of yourself"
              multiline
              rows={4}
              defaultValue="Eg : I'm a passionate full-stack developer with hands-on experience in React,Node ..."
              variant="standard"
            />

          </div>

        </div>

      )
      default: return null


    }

  }

  //addResume
  const handleAddResume = async () => {
    const { name, jobTitle, location } = userInput.personalDetails

    if (name && jobTitle && location) {
      try {
        const result = await addResumeAPI(userInput)
        // console.log(result);
        Swal.fire({
          title: "Resume Created!",
          icon: "success",
          draggable: true
        });
        setFinish(true)
        setResumeId(result.data.id)

      }
      catch (err) {
        console.log(err);
        Swal("Error","can't cpmplete the action","error");

      }
    }
    else {
      alert('please fill empty fields')
    }
  }



  return (

    <div>
      <Box sx={{ width: '100%' }}>
        <Stepper activeStep={activeStep}>
          {steps.map((label, index) => {
            const stepProps = {};
            const labelProps = {};
            if (isStepOptional(index)) {
              labelProps.optional = (
                <Typography variant="caption">Optional</Typography>
              );
            }
            if (isStepSkipped(index)) {
              stepProps.completed = false;
            }
            return (
              <Step key={label} {...stepProps}>
                <StepLabel {...labelProps}>{label}</StepLabel>
              </Step>
            );
          })}
        </Stepper>
        {activeStep === steps.length ? (
          <React.Fragment>
            <Typography sx={{ mt: 2, mb: 1 }}>
              All steps completed - you&apos;re finished
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
              <Box sx={{ flex: '1 1 auto' }} />
              <Button onClick={handleReset}>Reset</Button>
            </Box>
          </React.Fragment>
        ) : (
          <React.Fragment>
            <Typography sx={{ mt: 2, mb: 1 }}>Step {activeStep + 1}</Typography>
            <Box>{renderStepContent(activeStep)}</Box>
            <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>

              <Button
                color="inherit"
                disabled={activeStep === 0}
                onClick={handleBack}
                sx={{ mr: 1 }}
              >
                Back
              </Button>
              <Box sx={{ flex: '1 1 auto' }} />
              {isStepOptional(activeStep) && (
                <Button color="inherit" onClick={handleSkip} sx={{ mr: 1 }}>
                  Skip
                </Button>
              )}

              {activeStep === steps.length - 1 ? <Button onClick={handleAddResume}>Finish</Button> : <Button onClick={handleNext}>Next</Button>}

            </Box>
          </React.Fragment>
        )}
      </Box>

    </div>





  )
}

export default Steps

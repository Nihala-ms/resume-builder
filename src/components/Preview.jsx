import React, { useState } from 'react'
import Box from '@mui/material/Box'
import Paper from '@mui/material/Paper'
import Typography from '@mui/material/Typography'
import Divider from '@mui/material/Divider'
import Stack from '@mui/material/Stack'
import Button from '@mui/material/Button'
import Link from '@mui/material/Link'
import Edit from './Edit'
import { FaFileDownload, FaHistory} from 'react-icons/fa'
import html2canvas from 'html2canvas'
import jsPDF from 'jspdf'
import App from '../App'



function Preview({userInput,finish,resumeId,setUserInput}) {
   console.log(resumeId);

  const[downloadStatus,setDownloadStatus]=useState(false)

  //download-resume
  const downloadCV=async()=>{
    const input=document.getElementById('result');
    const canvas=await html2canvas(input,{scale:2}) //scale for paper view size
    const imgUrl=canvas.toDataURL("image/png")

  //to create the pdf
  const pdf=new jsPDF()
  const pdfWidth=pdf.internal.pageSize.getWidth()
  const pdfHeight=pdf.internal.pageSize.getHeight()
  pdf.addImage(imgUrl,'PNG',0,0,pdfWidth,pdfHeight)
  pdf.save("resume.pdf")

  //getDate
  const localTimeandDate=new Date()
  const timeStamp=`${localTimeandDate.toLocaleDateString()},${localTimeandDate.toLocaleTimeString()}`

  //proceed to API call to add download history
  try{
    const result=await addDownloadHistory({...userInput,imgUrl,timeStamp})
    console.log(result);
    setDownloadStatus(true)
  }
  catch(err){
    console.log(err);
  }

  }

  return (
    
    <div>
     {/* paper view  */}
     {userInput.personalDetails.name!="" &&
      <div className='flex-column' style={{ marginTop:"100px"}}>
        { finish&&
        <div className='d-flex justify-content-end align-items-center'>
          <button onClick={downloadCV} className='btn fs-3 text-primary'><FaFileDownload/></button>
          <div><Edit resumeId={resumeId}/></div>
          { downloadStatus&& <Link to={'/history'} className='btn fs-3 text-primary'><FaHistory/></Link>}
          <Link to={'/resumes'} className='btn text-primary'>BACK</Link>

        </div>}
        
        <Box>
          <Paper elevation={5} id="result">
            <Typography variant="h4" component="h2" align='center'>
            <h2>Name:{userInput.personalDetails.name}</h2>
            </Typography>
            <Typography variant="subtitle1" align='center' color='#00b0ff'>
            <p>Job title:{userInput.personalDetails.jobTitle}</p>
            </Typography>
            <Typography variant="body2" align='center'>
            <h2>{userInput.personalDetails.location}|{userInput.personalDetails.email}|{userInput.personalDetails.phone}</h2>
            </Typography>
            <Typography variant="body2" component="h2" align='center' mb={4}>
              <Link href={userInput.personalDetails.gitHub} target="_blank">GitHub</Link>
              <Link href={userInput.personalDetails.linkedIn} target="_blank">LinkedIn</Link>
              <Link href={userInput.personalDetails.portfolio} target="_blank">Portfolio</Link>
            </Typography>
            <Divider>Summary</Divider>
            <div className='container-fluid d-flex '>
              <p>{userInput.summary}</p>
            </div>
            <Divider>Education</Divider>
            <Typography variant='h6' align='center'>
            <h5>{userInput.educationDetails.course}</h5>
            <p><span>{userInput.educationDetails.college}</span>|<span>{userInput.educationDetails.university}</span>|<span>{userInput.educationDetails.year}</span></p>
            </Typography>
            <Divider>Professional Experience</Divider>
            <Typography variant='h6' align='center'>
            <h5>{userInput.experience.job}</h5>
            <p><span>{userInput.experience.company}</span>|<span>{userInput.experience.location}</span>|<span>{userInput.experience.duration}</span></p>
            </Typography>
            <Divider>Skill</Divider>
            <Stack spacing={2} direction="row" sx={{flexWrap:'wrap',gap:'10px',padding:'10px'}}>
              {userInput.skills.map(skill=>
              <Button variant='contained'>{skill}</Button>)}
            </Stack>
          </Paper>
        </Box>

      </div>}
      
    </div>
  )
}

export default Preview

import React from 'react'
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import LInk from '@mui/material/Link';


function Header() {
  const intro = 'A Resume Builder App is an essential tool for job seekers looking to create polished and effective resumes. By combining ease of use with professional design options, these apps empower users to present their qualifications confidently and increase their chances of landing job interviews.'
  return (
    <div>

      <Box sx={{ flexGrow: 1 }}>
        <AppBar position="static">
          <Toolbar>
            <IconButton
              size="large"
              edge="start"
              color="inherit"
              aria-label="menu"
              sx={{ mr: 2 }}
            >
              <img width={'70px'} src="https://th.bing.com/th/id/OIP.tFSqFexmR29xsLxoAK01mAHaHa?w=165&h=180&c=7&r=0&o=7&cb=defcache2&dpr=1.3&pid=1.7&rm=3&defcache=1" alt="logo" />
            </IconButton>
            <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
              <LInk to={'/'} style={{texDecoration:"none",color:"white"}}>              
              Resume-Builder
              </LInk>
            </Typography>
            <Tooltip title={intro}>
              <Button color="inherit">ABOUT</Button>
            </Tooltip>
          </Toolbar>
        </AppBar>
      </Box>

    </div>
  )
}

export default Header

import React, { useState } from 'react';
import { AppBar, Toolbar, Typography, Button, Box } from '@mui/material';

export const Header: React.FC = () => {
  const [activeButton, setActiveButton] = useState<string>('');

  const handleButtonClick = (buttonName: string) => {
    setActiveButton(buttonName);
  };

  const Logo = () => (
    <a href="/" style={{ textDecoration: 'none', color: 'inherit' }}>
      <Box sx={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 2L2 22H22L12 2Z" fill="#3D50DF" />
          <path d="M12 10L17 20H7L12 10Z" fill="#B2EBF2" />
        </svg>
        <Typography variant="h6" component="div" sx={{ ml: 1, fontWeight: 'bold', color: 'white' }} >
          Talon<span style={{ color: '#3D50DF' }}>.One</span>
        </Typography>
      </Box>
    </a>
  );

  return (
    <AppBar position="static" sx={{ backgroundColor: 'rgb(24, 24, 27)', boxShadow: 'none', borderBottom: '1px solid rgb(39, 39, 42)' }}>
      <Toolbar sx={{ justifyContent: 'space-between', padding: '0 16px' }}>
        {/* Left section for the logo */}
        <Logo />

        {/* Right section for navigation and buttons */}
        <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', gap: 2 }}>
          {['Profile','Audience'].map((name) => (
            <Button
              key={name}
              color="inherit"
              onClick={() => handleButtonClick(name)}
              href={`/${name.toLowerCase()}`}
              sx={{
                textTransform: 'none',
                color: activeButton === name ? 'white' : 'rgb(161, 161, 170)',
                textDecorationThickness: '2px',
                textUnderlineOffset: '4px',
                transition: 'color 0.2s, font-weight 0.2s, text-decoration 0.2s',
              }}
            >
              {name}
            </Button>
          ))}
        </Box>
      </Toolbar>
    </AppBar>
  );
};
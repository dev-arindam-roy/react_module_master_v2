import React from 'react';
import { Container } from 'react-bootstrap';
import { Outlet } from 'react-router-dom';
import './auth.css';

const auth = () => {
  return (
    <>
      <Container
        fluid
        className='vh-100 d-flex align-items-center justify-content-center bg-animated'
      >
        <Outlet />
      </Container>
    </>
  );
};

export default auth;

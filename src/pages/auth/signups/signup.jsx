import React, { useState } from 'react';
import { Row, Col, Card, Form, Button, FloatingLabel, Modal, Spinner } from 'react-bootstrap';
import {
  FaGoogle,
  FaFacebookF,
  FaGithub,
  FaLinkedinIn,
  FaTwitter,
} from 'react-icons/fa';
import { Link, useNavigate } from 'react-router-dom';
import { useForm, Controller } from 'react-hook-form';
import { useDispatch, useSelector } from "react-redux";
import { signupUser } from '../../../store/slices/signup';
import RoutePath from '../../../constants/routePaths.json';
import './signup.css';

const SignUp = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const signinClickHandler = (e) => {
    e.preventDefault();
    const _signupURL = `${RoutePath.AUTH}/${RoutePath.LOGIN}`;
    navigate(_signupURL);
  };

  const { data, isLoading, message, isSuccess } = useSelector((state) => state.signupUserSlice);

  console.log({ data, isLoading, message, isSuccess });

  const [showModal, setShowModal] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    reset,
    setValue,
    getValues,
    trigger,
    setFocus,
    clearErrors,
    formState: { errors, isDirty, isValid, isSubmitting, submitCount },
  } = useForm({
    mode: 'onChange',
    defaultValues: {
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
      terms: false,
    },
  });

  const watchName = watch('name');
  const watchEmail = watch('email');
  const watchPassword = watch('password');
  const watchConfirmPassword = watch('confirmPassword');

  const onSubmit = (data) => {
    console.log('Form Submitted ', data);
    console.log('Form Submit Count ', submitCount);
    console.log('Get Values', getValues());
    console.log('Get Values Name', getValues('name'));
    console.log('Get Values Email', getValues('email'));
    const payloadData = {
      name: data.name,
      email: data.email,
      password: data.password
    }
    dispatch(signupUser(payloadData))
      .then((response) => {
        console.log(response);
        reset();
        setFocus('name');
        clearErrors();
      }).catch((error) => {
        console.log(error);
      });
  };

  return (
    <>
      <Row className='w-100 justify-content-center'>
        <Col xs={11} sm={8} md={6} lg={4}>
          <Card className='shadow-lg border-0 rounded-4 p-4 login-card glass-effect'>
            <Card.Body>
              <h2 className='text-center mb-2 fw-bold custom-card-title'>
                Module Master
              </h2>

              <div className='heading-border mx-auto mb-3'></div>

              <p className='text-center text-muted mb-3'>
                <strong>Create Your Account</strong>
              </p>

              <Form onSubmit={handleSubmit(onSubmit)} noValidate>
                <FloatingLabel
                  controlId='userFullName'
                  label='Full Name'
                  className='mb-3'
                >
                  <Form.Control
                    type='text'
                    placeholder='Enter name'
                    isInvalid={!!errors.name}
                    isValid={!errors.name && watchName}
                    {...register('name', {
                      required: 'Please enter your name',
                      minLength: {
                        value: 4,
                        message: 'Name must be at least 2 characters',
                      },
                      maxLength: {
                        value: 20,
                        message: 'Name cannot exceed 20 characters',
                      },
                      pattern: {
                        value: /^[A-Za-z\s]+$/,
                        message: 'Please provide valid name',
                      },
                    })}
                  />
                  <Form.Control.Feedback type='invalid'>
                    {errors.name?.message}
                  </Form.Control.Feedback>
                </FloatingLabel>

                <FloatingLabel
                  controlId='userEmail'
                  label='Email address'
                  className='mb-3'
                >
                  <Form.Control
                    type='email'
                    placeholder='Enter email'
                    isInvalid={!!errors.email}
                    isValid={!errors.email && watchEmail}
                    {...register('email', {
                      required: 'Please enter email',
                      maxLength: {
                        value: 60,
                        message: 'Email cannot exceed 60 characters',
                      },
                      pattern: {
                        value:
                          /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[A-Za-z]{2,}$/,
                        message: 'Please enter valid email',
                      },
                    })}
                  />
                  <Form.Control.Feedback type='invalid'>
                    {errors.email?.message}
                  </Form.Control.Feedback>
                </FloatingLabel>
                
                <FloatingLabel
                  controlId='userPassword'
                  label='Password'
                  className='mb-3'
                >
                  <Form.Control
                    type='password'
                    placeholder='Password'
                    isInvalid={!!errors.password}
                    isValid={!errors.password && watchPassword}
                    {...register('password', {
                      required: 'Please enter password',
                      minLength: {
                        value: 8,
                        message: 'Password must be at least 8 characters',
                      },
                      maxLength: {
                        value: 20,
                        message: 'Password cannot exceed 20 characters',
                      },
                      pattern: {
                        value:
                          /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[!@#$%^&*(),.?":{}|<>_\-+=~`[\]\\;/]).+$/,
                        message: 'Please add a strong password',
                      },
                    })}
                  />
                  <Form.Control.Feedback type='invalid'>
                    {errors.password?.message}
                  </Form.Control.Feedback>
                </FloatingLabel>

                <FloatingLabel
                  controlId='userConfirmPassword'
                  label='Confirm Password'
                  className='mb-3'
                >
                  <Form.Control
                    type='password'
                    placeholder='Confirm password'
                    isInvalid={!!errors.confirmPassword}
                    isValid={!errors.confirmPassword && watchConfirmPassword}
                    {...register('confirmPassword', {
                      required: 'Please enter confirm password',
                      validate: (value) =>
                        value === watchPassword || 'Passwords do not match',
                    })}
                  />
                  <Form.Control.Feedback type='invalid'>
                    {errors.confirmPassword?.message}
                  </Form.Control.Feedback>
                </FloatingLabel>

                {/* ✅ Terms & Conditions Checkbox */}
        <Form.Group className="mb-3" controlId="terms">
          <Form.Check
            type="checkbox"
            label={
              <>
                I agree to the{" "}
                <span
                  style={{ color: "#fdfd03ff", cursor: "pointer", textDecoration: "none" }}
                  onClick={() => setShowModal(true)}
                >
                  Terms & Conditions
                </span>
              </>
            }
            {...register("terms", { required: "You must accept the Terms & Conditions" })}
            isInvalid={!!errors.terms}
            feedback={errors.terms?.message}   // ✅ show inline error
    feedbackType="invalid"            // ✅ make it red
          />
          <Form.Control.Feedback type="invalid">
            {errors.terms?.message}
          </Form.Control.Feedback>
        </Form.Group>

                <Button
                  variant='primary'
                  type='submit'
                  className='w-100 rounded-pill p-3 fw-bold btn-gradient'
                  disabled={!isDirty || !isValid || isSubmitting}
                >
                  {/* {isSubmitting ? 'Signing up...' : 'Sign Up'} */}
                  {/* {isLoading ? "Signing up..." : "Signup"} */}
                  {isLoading ? (
                    <>
                      <Spinner
                        animation="border"
                        size="sm"
                        role="status"
                        className="me-2"
                      />
                      Signing up...
                    </>
                  ) : (
                    "Signup"
                  )}
                </Button>
              </Form>

              {/* Social Signup */}
              <div className='text-center mt-3'>
                <p className='text-light mb-2'>Or sign up with</p>
                <div className='social-icons'>
                  <Link to='#' className='social-btn google'>
                    <FaGoogle className='social-icon google' />
                  </Link>
                  <Link to='#' className='social-btn facebook'>
                    <FaFacebookF />
                  </Link>
                  <Link to='#' className='social-btn github'>
                    <FaGithub />
                  </Link>
                  <Link to='#' className='social-btn linkedin'>
                    <FaLinkedinIn />
                  </Link>
                  <Link to='#' className='social-btn twitter'>
                    <FaTwitter />
                  </Link>
                </div>
              </div>

              <p className='text-center text-light mt-3 mb-0'>
                Have any account?{' '}
                <Link
                  to='#'
                  className='signinup-text fw-bold text-decoration-none'
                  onClick={signinClickHandler}
                >
                  Sign In
                </Link>
              </p>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* ✅ Terms & Conditions Modal */}
      <Modal show={showModal} onHide={() => setShowModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Terms & Conditions</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p>
            Here you can place your Terms & Conditions text.  
            For example: "By signing up, you agree not to misuse our service, respect
            user data, and follow all applicable laws."
          </p>
          <p>
            You can also add bullet points or sections for clarity.
          </p>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default SignUp;

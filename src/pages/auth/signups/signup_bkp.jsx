import React from 'react';
import { Row, Col, Card, Form, Button, FloatingLabel, ProgressBar } from 'react-bootstrap';
import {
  FaGoogle,
  FaFacebookF,
  FaGithub,
  FaLinkedinIn,
  FaTwitter,
} from 'react-icons/fa';
import { Link, useNavigate } from 'react-router-dom';
import { useForm, Controller } from 'react-hook-form';
import RoutePath from '../../../constants/routePaths.json';
import './signup.css';

const SignUp = () => {
  const navigate = useNavigate();
  const signinClickHandler = (e) => {
    e.preventDefault();
    const _signupURL = `${RoutePath.AUTH}/${RoutePath.LOGIN}`;
    navigate(_signupURL);
  };
  // function to calculate password strength
const calculateStrength = (password) => {
  let score = 0;
  if (!password) return score;

  // basic scoring
  if (password.length >= 8) score += 20;
  if (/[A-Z]/.test(password)) score += 20;
  if (/[a-z]/.test(password)) score += 20;
  if (/\d/.test(password)) score += 20;
  if (/[!@#$%^&*(),.?":{}|<>_\-+=~`[\]\\;/]/.test(password)) score += 20;

  return score; // max 100
};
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
    },
  });

  const watchName = watch('name');
  const watchEmail = watch('email');
  const watchPassword = watch('password');
  const watchConfirmPassword = watch('confirmPassword');

  const strength = calculateStrength(watchPassword);

  // Color logic → only green if all conditions met
  const getStrengthColor = (value) => {
    if (value < 40) return "danger";   // weak
    if (value < 80) return "warning";  // medium
    if (value === 100) return "success"; // strong only when all rules are met
    return "warning";
  };

  const getStrengthLabel = (value) => {
    if (value < 40) return "Weak";
    if (value < 80) return "Medium";
    if (value === 100) return "Strong";
    return "";
  };

  const onSubmit = (data) => {
    console.log('Form Submitted ', data);
    console.log('Form Submit Count ', submitCount);
    console.log('Get Values', getValues());
    console.log('Get Values Name', getValues('name'));
    console.log('Get Values Email', getValues('email'));
    reset();
    setFocus('name');
    clearErrors();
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
                <div className="mb-3">
                <FloatingLabel
                  controlId='userPassword'
                  label='Password'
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

                {/* Password Strength Progress Bar */}
      {watchPassword && (
        <>
          <ProgressBar
            now={strength}
            variant={getStrengthColor(strength)}
            className="mt-2 password-strength-bar"
          />
          <small className="text-muted">{getStrengthLabel(strength)}</small>
        </>
      )}
      </div>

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

                <Button
                  variant='primary'
                  type='submit'
                  className='w-100 rounded-pill p-3 fw-bold btn-gradient'
                  disabled={!isDirty || !isValid || isSubmitting}
                >
                  {isSubmitting ? 'Signing up...' : 'Sign Up'}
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
    </>
  );
};

export default SignUp;

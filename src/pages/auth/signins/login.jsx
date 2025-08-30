import React, { useEffect } from 'react';
import {
  Row,
  Col,
  Card,
  Form,
  Button,
  FloatingLabel,
  Spinner,
  Alert
} from 'react-bootstrap';
import {
  FaGoogle,
  FaFacebookF,
  FaGithub,
  FaLinkedinIn,
  FaTwitter,
} from 'react-icons/fa';
import { Link, useNavigate } from 'react-router-dom';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useDispatch, useSelector } from 'react-redux';
import { signinUser } from '../../../store/slices/signin';
import RoutePath from '../../../constants/routePaths.json';
import './login.css';

const schema = yup.object().shape({
  email: yup
    .string()
    .required('Email is required')
    .email('Invalid email format')
    .matches(
      /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[A-Za-z]{2,}$/,
      'Please enter valid email'
    ),
  password: yup
    .string()
    .required('Password is required')
    .min(6, 'Password must be at least 6 characters'),
});

const Login = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const signupClickHandler = (e) => {
    e.preventDefault();
    const _signupURL = `${RoutePath.AUTH}/${RoutePath.SIGNUP}`;
    navigate(_signupURL);
  };
  const forgotPasswordHandler = (e) => {
    e.preventDefault();
    const _forgotPwdURL = `${RoutePath.AUTH}/${RoutePath.FORGOT_PASSWORD}`;
    navigate(_forgotPwdURL);
  };

  const { data, isLoading, message, isSuccess } = useSelector(
    (state) => state.signinUserSlice
  );

  const {
    register,
    handleSubmit,
    watch,
    reset,
    setValue,
    trigger,
    setFocus,
    control,
    formState: { errors, isDirty, isValid, isSubmitting, submitCount },
  } = useForm({
    resolver: yupResolver(schema),
    mode: 'onChange',
    defaultValues: {
      email: '',
      password: '',
      remember: false,
    },
  });

  const watchEmail = watch('email');
  const watchPassword = watch('password');

  useEffect(() => {
    console.log(data, isLoading, message, isSuccess);
  }, []);

  useEffect(() => {
    if (isSuccess && message) {
      // Navigate to dashboard on success
      navigate(`${RoutePath.DASHBOARD}/${RoutePath.DASHBOARD_HOME}`);
    }
  }, [isSuccess, message, navigate]);

  // ✅ Auto load remembered email if exists
  useEffect(() => {
    const rememberMe = localStorage.getItem('rememberMe');
    const savedEmail = localStorage.getItem('userEmail');
    const savedPassword = localStorage.getItem('userPassword');

    if (rememberMe === 'true' && savedEmail) {
      setValue('email', savedEmail); // prefill email
      setValue('password', savedPassword); // prefill password
      setValue('remember', true); // check checkbox
    }
  }, [setValue]);

  const onSubmit = (data) => {
    console.log('Form Data:', data);
    dispatch(signinUser({ email: data.email, password: data.password }))
      .then((response) => {
        console.log('response', response);
        if (data.remember) {
          localStorage.setItem('userEmail', data.email);
          localStorage.setItem('userPassword', data.password);
          localStorage.setItem('rememberMe', 'true');
        } else {
          localStorage.removeItem('userEmail');
          localStorage.removeItem('userPassword');
          localStorage.setItem('rememberMe', 'false');
        }
      })
      .catch((err) => {
        console.log('err', err);
      });

    // continue login API call...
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
                Sign in to continue to <strong>Dashboard</strong>
              </p>

              {/* ✅ Show login error message */}
            {! isSuccess && message && (
              <Alert variant="danger" className="mb-3 text-center">
                {message}
              </Alert>
            )}

            {isSuccess && message && (
              <Alert variant="success" className="mb-3 text-center">
                {message}
              </Alert>
            )}

              <Form onSubmit={handleSubmit(onSubmit)} noValidate>
                <FloatingLabel
                  controlId='userEmail'
                  label='Email address'
                  className='mb-3'
                >
                  <Form.Control
                    type='email'
                    placeholder='Enter email'
                    {...register('email')}
                    isInvalid={!!errors.email}
                    isValid={!errors.email && watchEmail}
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
                    {...register('password')}
                    isInvalid={!!errors.password}
                    isValid={!errors.password && watchPassword}
                  />
                  <Form.Control.Feedback type='invalid'>
                    {errors.password?.message}
                  </Form.Control.Feedback>
                </FloatingLabel>

                <div className='d-flex justify-content-between mb-3 small-text'>
                  <Form.Check
                    type='checkbox'
                    label='Remember me'
                    {...register('remember')}
                  />
                  <Link
                    to='#'
                    className='link-light'
                    onClick={forgotPasswordHandler}
                  >
                    Forgot Password?
                  </Link>
                </div>

                <Button
                  variant='primary'
                  type='submit'
                  className='w-100 rounded-pill p-3 fw-bold btn-gradient'
                  disabled={!isDirty || !isValid || isSubmitting}
                >
                  {isLoading ? (
                    <>
                      <Spinner
                        animation='border'
                        size='sm'
                        role='status'
                        className='me-2'
                      />
                      Signing...
                    </>
                  ) : (
                    'Sign In'
                  )}
                </Button>
              </Form>

              {/* Social Signup */}
              <div className='text-center mt-3'>
                <p className='text-light mb-2'>Or sign in with</p>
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
                Don't have an account?{' '}
                <Link
                  to='#'
                  className='signinup-text fw-bold text-decoration-none'
                  onClick={signupClickHandler}
                >
                  Sign Up
                </Link>
              </p>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </>
  );
};

export default Login;

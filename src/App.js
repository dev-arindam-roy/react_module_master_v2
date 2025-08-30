import { RouterProvider } from 'react-router-dom';
import React, { Suspense } from 'react';
import LazyLoader from './components/lazyloader';
import Routes from './routes/routes';
import 'react-toastify/dist/ReactToastify.css';
import { ToastContainer } from 'react-toastify';
import './App.css';

function App() {
  return (
    <>
      <Suspense fallback={<LazyLoader />}>
        <RouterProvider router={Routes} />
      </Suspense>
      <ToastContainer
        position='top-right'
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme='colored'
        className='onex-toast'
      />
    </>
  );
}

export default App;

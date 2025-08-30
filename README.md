https://chatgpt.com/share/689f6942-3abc-800f-a915-8a84a072f3e8
https://github.com/dev-arindam-roy/react-multi-cuisine-pos-app-v2/blob/master/src/App.js
https://github.com/dev-arindam-roy/React-Router
https://github.com/dev-arindam-roy/React-Router-Code-Evolution

npx create-react-app@latest my-app

npm install react-hook-form yup @hookform/resolvers --legacy-peer-deps
npm install react-bootstrap bootstrap yup @hookform/resolvers react-hook-form
npm i react-bootstrap bootstrap react-hook-form react-icons react-sweetalert2 react-toastify --legacy-peer-deps
npm i react-redux @reduxjs/toolkit axios dotenv --legacy-peer-deps


https://chatgpt.com/share/689f6942-3abc-800f-a915-8a84a072f3e8
https://chatgpt.com/share/68a47c1f-b9ec-800f-9557-4e0d388d595e
https://chatgpt.com/share/68a7117a-7eb4-800f-8eda-5e75129c8d69

https://getbootstrap.com/docs/5.0/examples/dashboard/#

## Full list of destructurable variables from useForm()

| Variable / Method  | Type       | Description                                                 |
| ------------------ | ---------- | ----------------------------------------------------------- |
| **`register`**     | `Function` | Connects your input to React Hook Form.                     |
| **`handleSubmit`** | `Function` | Handles form submission (runs validation, gives form data). |
| **`watch`**        | `Function` | Watch specific input(s) value changes in real-time.         |
| **`setValue`**     | `Function` | Programmatically set an input’s value.                      |
| **`getValues`**    | `Function` | Get current values of form fields.                          |
| **`reset`**        | `Function` | Reset form fields to initial values or empty.               |
| **`resetField`**   | `Function` | Reset only one specific field.                              |
| **`trigger`**      | `Function` | Manually trigger validation on specific fields.             |
| **`control`**      | `Object`   | Control object for Controller/Custom components.            |
| **`unregister`**   | `Function` | Unregister an input (stop tracking it).                     |
| **`setFocus`**     | `Function` | Set focus to a specific field.                              |
| **`clearErrors`**  | `Function` | Clear field errors manually.                                |
| **`formState`**    | `Object`   | Holds all form states (see below).                          |


## Inside formState:

| Property                 | Type      | Description                                        |
| ------------------------ | --------- | -------------------------------------------------- |
| **`errors`**             | `Object`  | Validation errors for each field.                  |
| **`isDirty`**            | `boolean` | `true` if any field value is changed from default. |
| **`dirtyFields`**        | `Set`     | List of fields changed.                            |
| **`isSubmitted`**        | `boolean` | `true` after form is submitted.                    |
| **`isSubmitSuccessful`** | `boolean` | `true` if last submit was successful.              |
| **`submitCount`**        | `number`  | Number of times form was submitted.                |
| **`touchedFields`**      | `Set`     | Fields that have been touched.                     |
| **`isSubmitting`**       | `boolean` | `true` while form is submitting (async).           |
| **`isValid`**            | `boolean` | `true` if the entire form is valid.                |
| **`isValidating`**       | `boolean` | `true` if form is currently validating.            |
| **`defaultValues`**      | `Object`  | Initial default values.                            |


register → connect inputs.
handleSubmit → form submission.
watch → live values of Name and Email.
reset → reset all fields.
setValue → programmatically set a field value.
getValues → get current form values (used if needed).
trigger → manually trigger validation for specific fields.
setFocus → focus a field programmatically.
unregister → you can remove a field from form tracking (not used here).
control + Controller → handle custom components like checkboxes, selects, or datepickers.
formState → track errors, dirty state, touched fields, submit count, validity, isSubmitting.

######
######

🔒 Step 1: Create an Auth Guard (middleware-like)

You can create a reusable wrapper that checks authentication state (from localStorage, sessionStorage, Redux, or Context).

// src/routes/PrivateRoute.jsx
import { Navigate, Outlet } from "react-router-dom";

const PrivateRoute = ({ allowedRoles }) => {
  const token = localStorage.getItem("token"); // Example auth check
  const userRole = localStorage.getItem("role");

  if (!token) {
    return <Navigate to="/auth/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(userRole)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return <Outlet />; // Render child routes
};

export default PrivateRoute;

🔒 Step 2: Use It in Your Routes

Now you can wrap any protected section of your router:

import PrivateRoute from "./PrivateRoute";

const routes = createBrowserRouter([
  {
    path: RoutePath.ROOT,
    element: <SiteLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: RoutePath.ABOUT_US, element: <AboutusPage /> },
      { path: RoutePath.PRODUCTS, element: <ProductPage /> },
      { path: RoutePath.CONTACT_US, element: <ContactusPage /> },
    ],
  },

  // 🔒 Protected Routes
  {
    path: "/dashboard",
    element: <PrivateRoute />,  // middleware-like wrapper
    children: [
      {
        index: true,
        element: <div>Dashboard Home</div>, // Example
      },
      {
        path: "account",
        element: <div>My Account</div>,
      },
    ],
  },

  // Auth Routes
  {
    path: RoutePath.AUTH,
    element: <AuthLayout />,
    children: [
      { index: true, element: <Navigate to="login" /> },
      { path: RoutePath.LOGIN, element: <Login /> },
      { path: RoutePath.SIGNUP, element: <SignUp /> },
      { path: RoutePath.FORGOT_PASSWORD, element: <ForgotPassword /> },
      { path: RoutePath.RESET_PASSWORD, element: <ResetPassword /> },
    ],
  },

  {
    path: "*",
    element: <NotFound />,
  },
]);

🔒 Step 3: Role-Based Protection (optional)

If you want role-based middleware (like admin-only routes), you can pass props:

{
  path: "/admin",
  element: <PrivateRoute allowedRoles={['admin']} />,
  children: [
    { index: true, element: <div>Admin Dashboard</div> },
  ],
}


✅ This way your PrivateRoute acts like middleware.

If user isn’t logged in → redirect to /auth/login.

If user doesn’t have the right role → redirect to /unauthorized.

If user is valid → show the child routes.

👉 Do you want me to also show how to integrate this with your JWT + React Context/Redux auth store so it’s cleaner than checking localStorage directly?
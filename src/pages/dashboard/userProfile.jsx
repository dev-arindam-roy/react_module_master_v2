import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { userProfile } from "../../store/slices/userprofile";

const UserProfile = () => {
  const dispatch = useDispatch();

  const { data, isLoading, message, isSuccess, isError } = useSelector(
    (state) => state.userProfileSlice
  );

  useEffect(() => {
    dispatch(userProfile());
  }, [dispatch]);

  if (isLoading) {
    return <p>Loading profile...</p>;
  }

  if (isError) {
    return <p style={{ color: "red" }}>{message || "Failed to load profile"}</p>;
  }

  if (!isSuccess || !data) {
    return <p>No profile found</p>;
  }

  return (
    <div>
      <h2>User Profile</h2>
      <ul>
        <li><strong>Name:</strong> {data.name}</li>
        <li><strong>Email:</strong> {data.email}</li>
      </ul>
    </div>
  );
};

export default UserProfile;

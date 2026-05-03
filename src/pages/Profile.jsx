import React from "react";
import { useLocation } from "react-router-dom";

const Profile = () => {
  const { userId } = useLocation().state;
  console.log(userId);

  return (
    <div>
      Profile
      <div>
        the user id sent is
        <span style={{ color: "red" }}> {userId}</span>
        <br />u can fetch the api now
      </div>
    </div>
  );
};

export default Profile;

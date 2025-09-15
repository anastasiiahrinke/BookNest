import React from 'react';

const Profile = () => {
  return (
    <div className="min-h-screen bg-darkBg text-darkText flex flex-col items-center justify-center p-8">
      <h1 className="font-secondary text-4xl mb-4">Profile</h1>
      <p className="font-primary text-lg text-center max-w-xl">
        Manage your account information, view your reading stats, and update your preferences.
      </p>
    </div>
  );
};

export default Profile;

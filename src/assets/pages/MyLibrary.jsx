import React from 'react';

const MyLibrary = () => {
  return (
    <div className="min-h-screen bg-darkBg text-darkText flex flex-col items-center justify-center p-8">
      <h1 className="font-secondary text-4xl mb-4">My Library</h1>
      <p className="font-primary text-lg text-center max-w-xl">
        This is your personal library. Here you can see all the books you've added.
      </p>
      <p className="mt-4 font-primary text-gray-600">[Book list will appear here]</p>
    </div>
  );
};

export default MyLibrary;

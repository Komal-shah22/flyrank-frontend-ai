'use client';

import { useState } from 'react';

export default function Settings() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [darkMode, setDarkMode] = useState(false);

  const handleSave = () => {
    console.log({ name, email, darkMode });
  };

  return (
    <div className="p-8">
      <h1 className="text-2xl mb-6">User Settings</h1>

      <div className="mb-4">
        <label className="block mb-2">Name</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border p-2 w-full"
        />
      </div>

      <div className="mb-4">
        <label className="block mb-2">Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="border p-2 w-full"
        />
      </div>

      <div className="mb-4">
        <label className="flex items-center">
          <input
            type="checkbox"
            checked={darkMode}
            onChange={(e) => setDarkMode(e.target.checked)}
            className="mr-2"
          />
          Dark Mode
        </label>
      </div>

      <button
        onClick={handleSave}
        className="bg-blue-500 text-white px-4 py-2"
      >
        Save
      </button>
    </div>
  );
}

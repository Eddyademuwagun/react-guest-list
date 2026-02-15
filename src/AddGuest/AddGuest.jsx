import { useState } from 'react';

export default function AddGuest({ prop }) {
  const [firstName, setFirstName] = useState('');

  const [lastName, setLastName] = useState('');

  const handleSubmit = (e) => {
    // add guest to guestList
    prop(firstName, lastName);
    setFirstName('');
    setLastName('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      // e.preventDefault();
      e.preventDefault(); // 🔥 REQUIRED
      handleSubmit();
    }
  };

  return (
    <form>
      <label>
        First Name{' '}
        <input
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
        />
      </label>
      <label>
        {' '}
        Last Name{' '}
        <input
          value={lastName}
          onChange={(e) => setLastName(e.target.value)}
          onKeyDown={handleKeyDown}
        />
      </label>
    </form>
  );
}

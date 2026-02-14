import { useRef, useState } from 'react';

export default function AddGuest() {
  const formRef = useRef(null);

  const [firstName, setFirstName] = useState('');

  const [lastName, setLastName] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    setFirstName('');
    setLastName('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      console.log(e.key);
      e.preventDefault();
      formRef.current?.requestSubmit();
    }
  };

  return (
    <form ref={formRef} onSubmit={handleSubmit}>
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

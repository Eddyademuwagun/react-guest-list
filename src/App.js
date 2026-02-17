import './App.css';
import { useState } from 'react';
import AddGuest from './AddGuest/AddGuest';
import ShowGuest from './ShowGuest/ShowGuest';

export default function App() {
  const [guests, setGuests] = useState([]);
  const [initialId, setInitialId] = useState(0);

  const addGuest = (firstName, lastName) => {
    setInitialId(initialId + 1);
    setGuests((list) => [
      ...list,
      {
        id: initialId,
        firstName: firstName,
        lastName: lastName,
        attending: false,
      },
    ]);
    console.log(guests);
  };

  const deleteGuest = (id) => {
    setGuests((prevGuests) => prevGuests.filter((guest) => guest.id !== id));
  };

  return (
    <div className="App">
      <header className="App-header">
        <h3>Guest List</h3>
        <AddGuest prop={addGuest} />
        <ul>
          {' '}
          {guests.map((guest) => {
            return (
              <li key={`guest-${guest.id}`}>
                <ShowGuest guest={guest} deleteGuest={deleteGuest} />
              </li>
            );
          })}
        </ul>{' '}
        {/* for every guest in guests
            show <Guest> */}
      </header>
    </div>
  );
}

// 2 input fields, first name and last name with labels.
// list for storing the guest, guests = [ {first name; vici, last name: chmiel, attending: false}, {first name; eddy, last name:ade, attending: true}, {} ....]
// useEffect tracking guest list, clearing input field
// Looping over guest array and displaying each guest in a guest component.
// Guest component should contain: check box, first name, last name and a remove button. and the remove button should have the arial-label attribute
// If guest is attending, then checkbox should be tick and text attending displayed.

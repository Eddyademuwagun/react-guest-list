export default function ShowGuest({ guest, deleteGuest }) {
  return (
    <div data-test-id="guest">
      <input type="checkbox"></input>

      <div>{guest.firstName}</div>

      <div>{guest.lastName}</div>

      <button onClick={(e) => deleteGuest(guest.id)}>remove</button>
    </div>
  );
}

// function MyCheckbox() {
//   const [checked, setChecked] = useState(false);

//   const handleChange = (e) => {
//     setChecked(e.target.checked);
//   };

//   return (
//     <label>
//       <input
//         type="checkbox"
//         checked={checked}
//         onChange={handleChange}
//       />
//       Accept Terms
//     </label>
//   );
// }

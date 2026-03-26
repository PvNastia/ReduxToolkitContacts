import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {addContact,removeContact, toggleContact}from './contact/contactSlice'; 

function App() {
  const [input, setInput] = useState('');
const contacts = useSelector((state) => state.contact.contacts); 
  const dispatch = useDispatch();

  const handleAddTodo = (e) => {
    e.preventDefault();
    if (input.trim()) {
      dispatch(addContact(input));
      setInput('');
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>My contacts</h1>
      <form onSubmit={handleAddTodo}>
        <input 
          value={input} 
          onChange={(e) => setInput(e.target.value)} 
          placeholder="Write a number"
        />
        <button type="submit">Add contact</button>
      </form>

      <ul>
        {contacts.map((contact) => (
          <li key={contact.id} style={{ textDecoration: contact.completed ? 'line-through' : 'none' }}>
            <span onClick={() => dispatch(toggleContact(contact.id))} style={{ cursor: 'pointer' }}>
              {contact.text}
            </span>
            <button onClick={() => dispatch(removeContact(contact.id))} style={{ marginLeft: '10px' }}>
              remove
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
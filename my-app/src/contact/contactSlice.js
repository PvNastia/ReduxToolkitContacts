import { createSlice, nanoid } from '@reduxjs/toolkit'

const initialState = {
    contacts: [{ id: 1, text: '+2993939994', completed: false }]
}

export const contactSlice = createSlice({
    name: 'contact',
    initialState,
    reducers: {
        addContact: (state, action) => {
            const contact = {
                id: nanoid(),
                text: action.payload,
                completed: false
            }
            state.contacts.push(contact)
        },

        removeContact: (state, action) => {
            state.contacts = state.contacts.filter((contact) => contact.id !== action.payload)
        },
        toggleContact: (state, action) => {
            const contact = state.contacts.find((contact) => contact.id === action.payload)
            if (contact) {
                contact.completed = !contact.completed
            }
        }
    }
})
export const { addContact, removeContact, toggleContact } = contactSlice.actions;
export default contactSlice.reducer;
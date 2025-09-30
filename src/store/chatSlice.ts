import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

interface Message {
  id: number;
  type: 'bot' | 'user';
  text: string;
}

interface ChatState {
  messages: Message[];
  inputText: string;
}

const initialState: ChatState = {
  messages: [
    {
      id: 1,
      type: 'bot',
      text: "👋 Hello I am here to help you schedule a medical appointment. Tell me more about yourself. I would like to know:\n\n1. Your name:\n2. Your date of birth:\n3. Your contact number:\n4. Your email address:",
    },
  ],
  inputText: '',
};

const chatSlice = createSlice({
  name: 'chat',
  initialState,
  reducers: {
    addMessage: (state, action: PayloadAction<Omit<Message, 'id'>>) => {
      state.messages.push({
        ...action.payload,
        id: state.messages.length + 1,
      });
    },
    setInputText: (state, action: PayloadAction<string>) => {
      state.inputText = action.payload;
    },
    clearInput: (state) => {
      state.inputText = '';
    },
  },
});

export const { addMessage, setInputText, clearInput } = chatSlice.actions;
export default chatSlice.reducer;

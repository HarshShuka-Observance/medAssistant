import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

interface UserState {
  name: string;
  dob: string;
  phone: string;
  email: string;
  doctor: string;
  clinic: string;
  confirmMethod: string[];
  rating: string;
  feedback: string;
}

const initialState: UserState = {
  name: '',
  dob: '',
  phone: '',
  email: '',
  doctor: '',
  clinic: '',
  confirmMethod: [],
  rating: '',
  feedback: '',
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    updateUserInfo: (state, action: PayloadAction<Partial<UserState>>) => {
      return { ...state, ...action.payload };
    },
    resetUserInfo: () => initialState,
  },
});

export const { updateUserInfo, resetUserInfo } = userSlice.actions;
export default userSlice.reducer;

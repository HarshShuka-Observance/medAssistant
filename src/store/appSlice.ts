import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

type Section = 'chat' | 'insurance' | 'selections' | 'calendar' | 'appointmentDetails' | 'confirmation' | 'rating';

interface AppState {
  currentSection: Section;
  completedSections: Section[];
  chatCompleted: boolean;
  insuranceCompleted: boolean;
  selectionsCompleted: boolean;
  calendarCompleted: boolean;
  appointmentDetailsCompleted: boolean;
  confirmationCompleted: boolean;
}

const initialState: AppState = {
  currentSection: 'chat',
  completedSections: [],
  chatCompleted: false,
  insuranceCompleted: false,
  selectionsCompleted: false,
  calendarCompleted: false,
  appointmentDetailsCompleted: false,
  confirmationCompleted: false,
};

const appSlice = createSlice({
  name: 'app',
  initialState,
  reducers: {
    completeSection: (state, action: PayloadAction<Section>) => {
      const section = action.payload;
      if (!state.completedSections.includes(section)) {
        state.completedSections.push(section);
      }
      
      // Update specific completion flags
      if (section === 'chat') state.chatCompleted = true;
      if (section === 'insurance') state.insuranceCompleted = true;
      if (section === 'selections') state.selectionsCompleted = true;
      if (section === 'calendar') state.calendarCompleted = true;
      if (section === 'appointmentDetails') state.appointmentDetailsCompleted = true;
      if (section === 'confirmation') state.confirmationCompleted = true;
    },
    setCurrentSection: (state, action: PayloadAction<Section>) => {
      state.currentSection = action.payload;
    },
  },
});

export const { completeSection, setCurrentSection } = appSlice.actions;
export default appSlice.reducer;

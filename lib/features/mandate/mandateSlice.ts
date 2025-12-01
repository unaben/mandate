import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { MandateDetails } from '../api/apiSlice';

interface MandateState {
  details: MandateDetails | null;
}

const initialState: MandateState = {
  details: null,
};

const mandateSlice = createSlice({
  name: 'mandate',
  initialState,
  reducers: {
    setMandateDetails: (state, action: PayloadAction<MandateDetails>) => {
      state.details = action.payload;
    },
    clearMandateDetails: (state) => {
      state.details = null;
    },
  },
});

export const { setMandateDetails, clearMandateDetails } = mandateSlice.actions;
export default mandateSlice.reducer;
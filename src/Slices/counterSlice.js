import { createSlice } from '@reduxjs/toolkit';

const counterSlice = createSlice({
  name: 'counter', // slice name
  initialState: { value: 0 }, // initial state
  reducers: {
    increment: (state) => { 
      state.value += 1; // ✅ You can mutate state directly (Immer handles immutability)
    },
    decrement: (state) => {
      state.value -= 1;
    },
    incrementByAmount: (state, action) => {
      state.value += action.payload; // payload = value passed during dispatch
    },
  },
});

export const { increment, decrement, incrementByAmount } = counterSlice.actions;
export default counterSlice.reducer;

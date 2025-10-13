import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
interface LocationState {
  location: string[];
}

const initialState: LocationState = {
  location: ["Bangalore", "Chennai", "Delhi"],
};

const locationSlice = createSlice({
        name: "location"
        ,
        initialState,
        reducers: {
        save: (state, action: PayloadAction<string>) => {
        // “Mutating” state is okay due to Immer
        state.location.push(action.payload);
        },
        remove: (state, action: PayloadAction<string>) => {
        state.location = state.location.filter(loc => loc !== action.payload);
        }
    },
});
export const { save, remove } = locationSlice.actions;
export default locationSlice.reducer;
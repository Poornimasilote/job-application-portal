import { createSlice } from "@reduxjs/toolkit";

const applicationSlice = createSlice({
  name: "applications",
  initialState: {
    list: [],
  },
  reducers: {
    addApplication(state, action) {
      state.list.push(action.payload);
    },
    editApplication(state, action) {
      const index = state.list.findIndex((a) => a.id === action.payload.id);
      if (index !== -1) {
        state.list[index] = action.payload;
      }
    }
  },
});

export const { addApplication, editApplication } = applicationSlice.actions;
export default applicationSlice.reducer;

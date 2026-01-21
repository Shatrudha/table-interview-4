import { createSlice } from "@reduxjs/toolkit";

const initialData = Array.from({ length: 50 }).map((_, i) => ({
  id: i + 1,
  name: `User ${i + 1}`,
  email: `user${i + 1}@mail.com`,
  phone: `98765432${i % 10}`,
  industry: i % 2 ? "IT" : "Finance",
}));

const tableSlice = createSlice({
  name: "table",
  initialState: {
    data: initialData,
  },
  reducers: {
    addRow: (state, action) => {
      state.data.push(action.payload);
    },
  },
});

export const { addRow } = tableSlice.actions;
export default tableSlice.reducer;

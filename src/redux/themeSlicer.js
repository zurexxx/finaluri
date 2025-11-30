import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  darkMode: JSON.parse(localStorage.getItem("darkMode")) || false,
  font: localStorage.getItem("font") || "sans", 
};

const themeSlice = createSlice({
  name: "theme",
  initialState,
  reducers: {
    toggleTheme: (state) => {
      state.darkMode = !state.darkMode;
      localStorage.setItem("darkMode", JSON.stringify(state.darkMode));
    },
    setFont: (state, action) => {
      state.font = action.payload;
      localStorage.setItem("font",JSON.stringify(action.payload));
    },
  },
});

export const { toggleTheme, setFont } = themeSlice.actions;
export default themeSlice.reducer;
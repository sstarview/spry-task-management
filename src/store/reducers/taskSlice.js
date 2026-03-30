import { createSlice, current } from "@reduxjs/toolkit";

const taskSlice = createSlice({
  name: "task",
  initialState: {
    tasks: JSON.parse(localStorage.getItem("tasks")) || [],
    filter: {
      status: "All",
    },
  },
  reducers: {
    create: (state, action) => {
      // console.log("create", action, current(state.tasks));
      state.tasks.push(action.payload);

      localStorage.setItem("tasks", JSON.stringify(state.tasks));
    },
    read: (state) => {
      console.log("read", state);
    },
    update: (state) => {
      console.log("update", state);
    },
    delete: (state) => {
      console.log("delete", state);
    },
  },
});

export const { create, read, update } = taskSlice.actions;

export default taskSlice.reducer;

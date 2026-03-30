import { createSlice } from "@reduxjs/toolkit";

const taskSlice = createSlice({
  name: "task",
  initialState: {
    tasks: JSON.parse(localStorage.getItem("tasks")) || [],
    filter: {
      status: "All",
    },
  },
  reducers: {
    createTask: (state, action) => {
      state.tasks.push(action.payload);

      localStorage.setItem("tasks", JSON.stringify(state.tasks));
    },
    updateTask: (state, action) => {
      const currentIndex = state.tasks.findIndex(
        (t) => t.id === action.payload.id,
      );
      state.tasks[currentIndex] = action.payload;
      localStorage.setItem("tasks", JSON.stringify(state.tasks));
    },
    deleteTask: (state, action) => {
      state.tasks = state.tasks.filter((t) => t.id !== action.payload);
      localStorage.setItem("tasks", JSON.stringify(state.tasks));
    },
  },
});

export const { createTask, updateTask, deleteTask } = taskSlice.actions;

export default taskSlice.reducer;

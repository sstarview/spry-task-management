import { createSlice } from "@reduxjs/toolkit";

const taskSlice = createSlice({
  name: "task",
  initialState: {
    tasks: JSON.parse(localStorage.getItem("tasks")) || [],
    statusFilter: "All",
    sortByDueDate: false,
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
    setFilter: (state, action) => {
      state.statusFilter = action.payload;
    },
    toggleSortByDueDate: (state) => {
      state.sortByDueDate = !state.sortByDueDate;
    },
  },
});

export const {
  createTask,
  updateTask,
  deleteTask,
  setFilter,
  toggleSortByDueDate,
} = taskSlice.actions;

export default taskSlice.reducer;

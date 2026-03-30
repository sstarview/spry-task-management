import { configureStore } from "@reduxjs/toolkit";
import taskSlice from "./reducers/taskSlice";

const store = configureStore({
  reducer: {
    task: taskSlice,
  },
});

// Can still subscribe to the store
store.subscribe(() => console.log(store.getState()));

export default store;

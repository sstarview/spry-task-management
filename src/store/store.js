import { configureStore } from "@reduxjs/toolkit";
import countSlice from "./reducers/counterSlice";

const store = configureStore({
  reducer: {
    counter: countSlice,
  },
});

// Can still subscribe to the store
store.subscribe(() => console.log(store.getState()));

export default store;

// Still pass action objects to `dispatch`, but they're created for us
// store.dispatch(incremented());
// // {value: 1}
// store.dispatch(incremented());
// // {value: 2}
// store.dispatch(decremented());
// {value: 1}

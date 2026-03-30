// import { useRef, useState } from "react";
import "./App.css";
// import { useDispatch, useSelector } from "react-redux";
// import { incremented } from "./store/reducers/counterSlice";
import InputSection from "./components/input";
import TasksArea from "./components/tasks";
import SummaryCard from "./components/summary-card";
import TaskAction from "./components/Task-Action";
import Header from "./components/Header";

function App() {
  // const [count, setCount] = useState(0)
  // const count = useSelector((state) => state.counter.value);
  // const dispatch = useDispatch();
  // const [filter, setFilter] = useState("All");

  // const handleSortByDate = () => {
  //   console.log("handleSortByDate");
  // };

  return (
    <>
      <Header />
      <SummaryCard />
      <InputSection />
      <TaskAction />
      <TasksArea />
    </>
  );
}

export default App;

import "./App.css";
import Header from "./components/Header";
import SummaryCard from "./components/summary-card";
import InputSection from "./components/input";
import TaskAction from "./components/Task-Action";
import TasksArea from "./components/tasks";

function App() {
  return (
    <>
      <Header title="Task Management Dashboard" />
      <SummaryCard />
      <InputSection />
      <TaskAction />
      <TasksArea />
    </>
  );
}

export default App;

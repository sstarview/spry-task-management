import { useDispatch } from "react-redux";
import { setFilter, toggleSortByDueDate } from "../store/reducers/taskSlice";

const TaskAction = () => {
  const dispatch = useDispatch();

  const handleChange = (event) => {
    dispatch(setFilter(event.target.value));
  };

  const handleSort = () => {
    dispatch(toggleSortByDueDate());
  };
  return (
    <section className="list-controls">
      <select name="status" onChange={handleChange}>
        <option value="All">All</option>
        <option value="Pending">Pending</option>
        <option value="In Progress">In Progress</option>
        <option value="Completed">Completed</option>
      </select>

      <button onClick={handleSort}>Sort by Due Date</button>
    </section>
  );
};

export default TaskAction;

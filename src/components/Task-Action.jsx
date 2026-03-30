const TaskAction = (props) => {
  return (
    <section className="list-controls">
      <select onChange={(e) => props.setFilter(e.target.value)}>
        <option value="All">All</option>
        <option value="Pending">Pending</option>
        <option value="In Progress">In Progress</option>
        <option value="Completed">Completed</option>
      </select>

      <button onClick={props.handleSortByDate}>Sort by Due Date</button>
    </section>
  );
};

export default TaskAction;

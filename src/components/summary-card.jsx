import { useSelector } from "react-redux";

const SummaryCard = () => {
  const tasks = useSelector((state) => state.task.tasks);

  const total = tasks?.length || 0;
  const counts = tasks.reduce(
    (acc, task) => {
      if (task.status === "Pending") acc.pending++;
      else if (task.status === "In Progress") acc.inProgress++;
      else if (task.status === "Completed") acc.completed++;
      return acc;
    },
    { pending: 0, inProgress: 0, completed: 0 },
  );

  return (
    <section className="summary-cards">
      <div className="card">
        <div>Total</div>
        <div>{total}</div>
      </div>
      <div className="card">
        <div>Pending</div>
        <div>{counts.pending}</div>
      </div>
      <div className="card">
        <div>In Progress</div>
        <div>{counts.inProgress}</div>
      </div>
      <div className="card">
        <div>Completed</div>
        <div>{counts.completed}</div>
      </div>
    </section>
  );
};

export default SummaryCard;

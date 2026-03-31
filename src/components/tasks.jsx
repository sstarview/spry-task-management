import { useState } from "react";
import Form from "./Form";
import { useDispatch, useSelector } from "react-redux";
import { deleteTask } from "../store/reducers/taskSlice";

const TasksArea = () => {
  const [editingId, setEditingId] = useState(null);

  const { tasks, statusFilter, sortByDueDate } = useSelector(
    (state) => state.task,
  );
  const dispatch = useDispatch();

  const filteredTasks = tasks.filter((task) => {
    if (statusFilter === "All") return true;
    return task.status === statusFilter;
  });

  const displayTasks = sortByDueDate
    ? [...filteredTasks].sort(
        (a, b) => new Date(a.dueDate) - new Date(b.dueDate),
      )
    : filteredTasks;

  const handleDelete = (task) => {
    if (window.confirm(`Want to delete task ${task.title}`)) {
      dispatch(deleteTask(task.id));
    }
  };
  return (
    <section id="task-list">
      {displayTasks.map((task) => (
        <div key={task?.id}>
          {editingId === task?.id ? (
            <div className="edit-list">
              <Form
                editingId
                key={task.id}
                task={task}
                onCancel={() => setEditingId(null)}
              />
            </div>
          ) : (
            <div className="list">
              <h3>{task.title}</h3>
              <p>{task.description}</p>

              <div className="task-meta">
                <span>
                  <strong>Status:</strong> {task.status}
                </span>
                |
                <span>
                  <strong> Due:</strong> {task.dueDate}
                </span>
              </div>

              {/* can be seperated to one reusable components but skipped */}
              <div className="actions" style={{ marginTop: "10px" }}>
                <button onClick={() => setEditingId(task.id)}>Edit</button>
                <button onClick={() => handleDelete(task)}>Delete</button>
              </div>
            </div>
          )}
        </div>
      ))}
    </section>
  );
};

export default TasksArea;

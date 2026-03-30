import { useState } from "react";
import Form from "./Form";

const TasksArea = (props) => {
  const [editingId, setEditingId] = useState(null);

  const dummyTask = [
    {
      id: 1,
      title: "Complete Math",
      description: "A way to complete math in good way",
      status: "Pending",
      dueDate: new Date("03/04/2026"),
    },
    {
      id: 2,
      title: "Complete Science",
      description: "A way to complete math in good way",
      status: "Completed",
      dueDate: new Date("03/04/2026"),
    },
    {
      id: 3,
      title: "Complete Geography",
      description: "A way to complete Geography in good way",
      status: "Pending",
      dueDate: new Date("03/04/2026"),
    },
    {
      id: 4,
      title: "Complete Algorithm",
      description: "A way to complete Algorithm in good way",
      status: "In Progress",
      dueDate: new Date("03/04/2026"),
    },
    {
      id: 5,
      title: "Complete Good",
      description: "A way to complete good in good way",
      status: "Completed",
      dueDate: new Date("30/02/2026"),
    },
  ];

  const handleDelete = () => {};
  return (
    <section id="task-list">
      <ul>
        {dummyTask.map((task) => (
          <li
            key={task.id}
            style={{ borderBottom: "1px solid #ccc", padding: "10px" }}
          >
            {editingId === task.id ? (
              <Form task={task} onCancel={() => setEditingId(null)} />
            ) : (
              <div>
                <h3>{task.title}</h3>
                <p>{task.description}</p>

                <div className="task-meta">
                  <span>
                    <strong>Status:</strong> {task.status}
                  </span>
                  |
                  <span>
                    <strong> Due:</strong> {task.dueDate.toLocaleDateString()}
                  </span>
                </div>

                <div className="actions" style={{ marginTop: "10px" }}>
                  <button onClick={() => setEditingId(task.id)}>Edit</button>
                  <button
                    onClick={() => handleDelete(task.id)}
                    style={{ color: "red" }}
                  >
                    Delete
                  </button>
                </div>
              </div>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
};

export default TasksArea;

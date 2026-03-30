import { useDispatch } from "react-redux";
import { create, update } from "../store/reducers/taskSlice";

const Form = ({ task, onCancel }) => {
  const dispatch = useDispatch();

  const handleSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const data = Object.fromEntries(formData.entries());

    if (!data.title.trim() || !data.dueDate) {
      alert("Please fill out all mandatory fields.");
      return;
    }

    const newTask = {
      ...data,
      title: data.title.trim(),
      description: data?.description.trim(),
      id: task?.id || Date.now(),
    };

    if (task?.id) {
      dispatch(update(newTask));
    } else {
      dispatch(create(newTask));
      event.currentTarget.reset();
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="title">Title:</label>
        <input
          id="title"
          name="title"
          type="text"
          defaultValue={task?.title}
          required
        />
      </div>
      <div className="form-group">
        <label htmlFor="description">Description: </label>
        <input
          id="description"
          name="description"
          type="text"
          defaultValue={task?.description}
        />
      </div>

      <div className="form-group">
        <label htmlFor="status">Status:</label>
        <select id="status" name="status" defaultValue={task?.status}>
          <option>Pending</option>
          <option>In Progress</option>
          <option>Completed</option>
        </select>
      </div>
      <br />

      <div className="form-group">
        <label htmlFor="dueDate">Due Date:</label>
        <input id="dueDate" name="dueDate" type="date" required />
      </div>
      <br />

      <div className="form-group">
        <button type="button" onClick={onCancel}>
          Cancel
        </button>
        <button type="submit">Save</button>
      </div>
    </form>
  );
};

export default Form;

const Form = ({ task, onCancel, onSave }) => {
  return (
    <form>
      <div className="form-group">
        <label htmlFor="title">Title:</label>
        <input id="title" name="title" type="text" defaultValue={task?.title} />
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
        <input id="dueDate" name="dueDate" type="date" />
      </div>
      <br />

      <div className="form-group">
        <button type="button" onClick={onCancel}>
          Cancel
        </button>
        <button type="button" onClick={onSave}>
          Save
        </button>
      </div>
    </form>
  );
};

export default Form;

import { useRef, useState } from "react";
import Form from "./Form";

const InputSection = (props) => {
  const inputRef = useRef(null);
  const [isAdding, setIsAdding] = useState(false);

  const handleAddTask = (event) => {
    event.preventDefault();
    console.log("submit", inputRef.current.value);
  };

  return (
    <section id="input">
      {isAdding ? (
        <Form
          onCancel={() => setIsAdding(false)}
          onSave={(newTask) => {
            handleAddTask(newTask);
            setIsAdding(false);
          }}
        />
      ) : (
        <button className="btn-create" onClick={() => setIsAdding(true)}>
          + Create New Task
        </button>
      )}
    </section>
  );
};

export default InputSection;

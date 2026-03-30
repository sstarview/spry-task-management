import { useState } from "react";
import Form from "./Form";

const InputSection = () => {
  const [isAdding, setIsAdding] = useState(false);

  return (
    <section id="input">
      {isAdding ? (
        <Form onCancel={() => setIsAdding(false)} />
      ) : (
        <button className="btn-create" onClick={() => setIsAdding(true)}>
          + Create New Task
        </button>
      )}
    </section>
  );
};

export default InputSection;

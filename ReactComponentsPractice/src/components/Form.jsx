
import { useState } from "react";
import Button from "./Button";

function Form({ onAddStudent }) {
  const [name, setName] = useState("");
  const [course, setCourse] = useState("");
  const [year, setYear] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    onAddStudent({
      name,
      course,
      year
    });

    setName("");
    setCourse("");
    setYear("");
  }

  return (
    <form className="student-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Enter student name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />

      <input
        type="text"
        placeholder="Enter course"
        value={course}
        onChange={(e) => setCourse(e.target.value)}
        required
      />

      <input
        type="text"
        placeholder="Enter year"
        value={year}
        onChange={(e) => setYear(e.target.value)}
        required
      />

      <Button text="Add Student" type="submit" />
    </form>
  );
}

export default Form;

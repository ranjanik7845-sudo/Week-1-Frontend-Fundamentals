
function Card({ name, course, year, onDelete }) {
  return (
    <div className="student-card">
      <h3>{name}</h3>
      <p>Course: {course}</p>
      <p>Year: {year}</p>

      <button
        className="delete-button"
        onClick={onDelete}
      >
        Delete
      </button>
    </div>
  );
}

export default Card;

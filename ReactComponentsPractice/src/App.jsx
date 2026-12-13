
import { useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Card from "./components/Card";
import Form from "./components/Form";

function App() {
  const [students, setStudents] = useState([]);

  function addStudent(student) {
    const newStudent = {
      ...student,
      id: Date.now()
    };

    setStudents(previousStudents => [...previousStudents, newStudent]);
  }

  function deleteStudent(id) {
    setStudents(previousStudents =>
      previousStudents.filter(student => student.id !== id)
    );
  }

  return (
    <div className="app">
      <Header />

      <main className="container">
        <section className="form-section">
          <h2>Add New Student</h2>
          <Form onAddStudent={addStudent} />
        </section>

        <section className="students-section">
          <h2>Student Details</h2>

          <div className="student-list">
            {students.length > 0 ? (
              students.map(student => (
                <Card
                  key={student.id}
                  name={student.name}
                  course={student.course}
                  year={student.year}
                  onDelete={() => deleteStudent(student.id)}
                />
              ))
            ) : (
              <p>No student details available. Add a student to get started!</p>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;

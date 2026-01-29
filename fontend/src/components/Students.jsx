import { useEffect, useState } from "react";

function Students() {
  const [students, setStudents] = useState([]);

  const API = import.meta.env.VITE_API_URL;

  useEffect(() => {
  const API = import.meta.env.VITE_API_URL;
  fetch(`${API}/api/students`)
    .then(res => res.json())
    .then(data => console.log("Backend says:", data))
    .catch(err => console.log("Error:", err));
}, []);

  return (
    <div>
      <h2>Student List</h2>
      {students.map((s) => (
        <p key={s._id}>{s.name}</p>
      ))}
    </div>
  );
}

export default Students;

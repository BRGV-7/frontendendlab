import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;

    setLoading(true);
    setError(null);

    fetch('https://jsonplaceholder.typicode.com/users', { signal })
      .then((response) => {
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        return response.json();
      })
      .then((data) => {
        setStudents(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch((err) => {
        if (err.name === 'AbortError') return; // ignore aborts
        setError(err.message || 'Something went wrong');
        setLoading(false);
      });

    return () => controller.abort();
  }, [reloadKey]);

  const retry = () => setReloadKey((k) => k + 1);

  if (loading)
    return (
      <div className="App">
        <div className="spinner" />
        <div className="loading-text">Loading students…</div>
      </div>
    );

  if (error)
    return (
      <div className="App">
        <div className="error">Error: {error}</div>
        <button className="retry-btn" onClick={retry}>Retry</button>
      </div>
    );

  return (
    <div className="App">
      <h1>Student Data</h1>
      {students.length === 0 ? (
        <div className="empty-state">No students found.</div>
      ) : (
        <div className="student-cards">
          {students.map((student) => (
            <div key={student.id} className="student-card">
              <h2>{student.name}</h2>
              <p>Email: {student.email}</p>
              <p>Phone: {student.phone}</p>
              <p>Website: {student.website}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;

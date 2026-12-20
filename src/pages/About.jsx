export default function About() {
  return (
    <div>
      <h1>About TaskFlow</h1>
      <p>
        TaskFlow is a simple task management app that helps you plan your work, set priorities
        and track what is done. It was built with React JS as part of a university frontend project.
      </p>
      <h2>Features</h2>
      <ul>
        <li>Add, edit and delete tasks</li>
        <li>Set status (Pending or Completed) and priority (High, Medium or Low)</li>
        <li>Search and filter your tasks</li>
        <li>Dashboard with live task counts</li>
        <li>Data saved in your browser with localStorage</li>
      </ul>
      <h2>Built with</h2>
      <p>React, React Router, Vite, and CSS.</p>
    </div>
  )
}
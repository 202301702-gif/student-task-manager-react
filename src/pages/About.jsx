import React from "react";

function About() {
  return (
    <div className="page-container">

      <div className="content-card">

        <h1>About Student Task Manager</h1>

        <p>
          Student Task Manager is a simple React
          application that helps students organize
          their daily tasks and keep track of their
          progress.
        </p>

        <p>
          The application uses React components,
          React Router, custom hooks, forms,
          validation, local storage and Axios.
        </p>

        <h3>Project Features</h3>

        <ul>
          <li>Task management</li>
          <li>Task search and filtering</li>
          <li>Local storage</li>
          <li>Multiple pages</li>
          <li>Contact form validation</li>
          <li>Axios API request</li>
          <li>Custom React Hook</li>
          <li>404 Not Found page</li>
        </ul>

      </div>

    </div>
  );
}

export default About;
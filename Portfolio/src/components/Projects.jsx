import { useState } from "react";

function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  const projects = [
    {
      title: "Travel Booking System",
      tech: "React.js • Node.js • Express.js • MongoDB",
      github: "https://github.com/Vijaya-Pawar/travel-booking-project",
      desc: `
Developed a full-stack travel booking platform with an intuitive user interface and booking features.

• Implemented RESTful APIs for handling bookings and user data.
• Designed secure authentication and session management.
• Built scalable frontend and backend architecture.
• Integrated MongoDB for efficient data storage.
      `,
    },

    {
      title: "Course Management System",
      tech: "React.js • Node.js • Express.js • MySQL",
      github:
        "https://github.com/Vijaya-Pawar/Course_Management_using_Full_Stack",
      desc: `
Designed and developed a course management platform for students and administrators.

• Implemented CRUD operations for courses and student records.
• Added authentication and role-based access control.
• Designed optimized MySQL database schema.
• Developed REST APIs for backend communication.
      `,
    },

    {
      title: "Banking Management System",
      tech: "Java • MySQL • JDBC • Swing",
      github:
        "https://github.com/Vijaya-Pawar/Banking-Management-System",
      desc: `
Developed a desktop-based banking management system for handling customer accounts and transactions.

• Created account creation, deposit, withdrawal and balance enquiry modules.
• Integrated MySQL database using JDBC.
• Implemented secure transaction handling.
• Designed user-friendly GUI using Java Swing.
• Applied OOP principles and database management concepts.
      `,
    },
  ];

  return (
    <section
      id="projects"
      className="py-24 px-10 max-w-6xl mx-auto"
    >
      <h2 className="text-4xl font-bold text-cyan-400 mb-10 text-center">
        Projects
      </h2>

      {/* Project Cards */}
      <div className="grid md:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <div
            key={index}
            onClick={() => setSelectedProject(project)}
            className="
              bg-slate-900
              p-6
              rounded-2xl
              border
              border-slate-800
              hover:border-cyan-400
              cursor-pointer
              hover:scale-105
              transition-all
              duration-300
              shadow-lg
            "
          >
            <h3 className="text-2xl font-bold mb-4 text-white">
              {project.title}
            </h3>

            <p className="text-cyan-400 font-medium">
              {project.tech}
            </p>
          </div>
        ))}
      </div>

      {/* Modal */}
      {selectedProject && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 px-4">
          <div
            className="
              bg-slate-900
              border border-cyan-400
              rounded-2xl
              p-8
              max-w-2xl
              w-full
              shadow-2xl
            "
          >
            <h3 className="text-3xl font-bold text-cyan-400 mb-4">
              {selectedProject.title}
            </h3>

            <p className="text-lg text-white mb-4">
              {selectedProject.tech}
            </p>

            <div className="text-gray-300 leading-7 whitespace-pre-line">
              {selectedProject.desc}
            </div>

            <div className="flex gap-4 mt-8">
              <a
                href={selectedProject.github}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  bg-gray-800
                  hover:bg-gray-700
                  px-6
                  py-3
                  rounded-lg
                  font-semibold
                  transition
                "
              >
                View GitHub
              </a>

              <button
                onClick={() => setSelectedProject(null)}
                className="
                  bg-cyan-500
                  hover:bg-cyan-600
                  px-6
                  py-3
                  rounded-lg
                  font-semibold
                  transition
                "
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default Projects;
function Skills() {
  const skills = [
    "Java",
    "Python",
    "JavaScript",
    "React",
    "Postman",
    "MySQL",
    "Git",
    "GitHub"
  ];

  return (
    <section
      id="skills"
      className="py-24 px-10 max-w-6xl mx-auto"
    >
      <h2 className="text-4xl font-bold text-cyan-400 mb-10">
        Skills
      </h2>

      <div className="grid md:grid-cols-4 gap-6">
        {skills.map((skill) => (
          <div
            key={skill}
            className="bg-slate-900 p-6 rounded-2xl text-center border border-slate-800 hover:border-cyan-400 transition"
          >
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
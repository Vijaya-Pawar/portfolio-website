import profile from "../assets/profile.jpg";

function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen bg-slate-950 text-white flex items-center px-8 pt-20"
    >
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">

        {/* Left Side */}
        <div>

          <p className="text-cyan-400 font-semibold mb-3">
            Full Stack Developer
          </p>

          <h1 className="text-6xl md:text-7xl font-bold mb-6">
            Hi, I'm{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
              Vijaya Pawar
            </span>
          </h1>

          <p className="text-xl text-gray-400 leading-relaxed mb-8">
            Full Stack Developer with expertise in React.js,
            Node.js and SQL, experienced in building scalable
            web applications, RESTful APIs and efficient
            software solutions.
          </p>

          {/* <div className="flex flex-wrap gap-4 mb-8">
            <span className="bg-slate-800 px-4 py-2 rounded-full">
              React.js
            </span>

            <span className="bg-slate-800 px-4 py-2 rounded-full">
              Node.js
            </span>

            <span className="bg-slate-800 px-4 py-2 rounded-full">
              Java
            </span>

            <span className="bg-slate-800 px-4 py-2 rounded-full">
              SQL
            </span>
          </div> */}

          <div className="flex gap-4">

            <a
              href="/resume.pdf"
              target="_blank"
              className="bg-cyan-500 hover:bg-cyan-600 px-8 py-3 rounded-xl font-semibold"
            >
              Download Resume
            </a>

            <a
              href="#contact"
              className="border border-cyan-500 hover:bg-cyan-500 px-8 py-3 rounded-xl font-semibold"
            >
              Contact Me
            </a>

          </div>

          <div className="mt-10 text-gray-400 space-y-2">
            <p>📍 Sangli, Maharashtra, India</p>
            <p>📧 vijayapawar239@gmail.com</p>
            <p>📞 +91 7620097475</p>
          </div>

        </div>

        {/* Right Side */}
        <div className="flex justify-center">

          <img
            src={profile}
            alt="Vijaya Pawar"
            className="
              w-80
              h-80
              md:w-96
              md:h-96
              object-cover
              rounded-full
              border-4
              border-cyan-400
              shadow-[0_0_50px_rgba(34,211,238,0.5)]
            "
          />

        </div>

      </div>
    </section>
  );
}

export default Hero;
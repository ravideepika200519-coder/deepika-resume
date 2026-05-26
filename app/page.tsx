export default function ResumePage() {
  const skills = [
    "Next.js",
    "React.js",
    "HTML",
    "CSS",
    "JavaScript",
    "Java",
    "Python",
    "Tailwind CSS",
  ];

  const projects = [
    {
      title: "Online Rental Car Booking System",
      desc: "Developed a responsive car rental booking website with booking features and modern UI.",
    },
    {
      title: "E-Commerce Website",
      desc: "Built a responsive shopping website using Next.js and Tailwind CSS.",
    },
  ];

  return (
    <main className="min-h-screen bg-[#dce9ff] py-10 px-4">
      <div className="max-w-6xl mx-auto bg-white rounded-3xl overflow-hidden shadow-2xl">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-900 to-blue-500 text-white p-10">
          <h1 className="text-6xl font-extrabold tracking-wide uppercase">
            Deepika
          </h1>

          <p className="text-2xl mt-4 text-blue-100">
            Student
          </p>

          <div className="grid md:grid-cols-2 gap-4 mt-8">
            <div className="bg-blue-700/30 px-6 py-4 rounded-2xl">
              📍 Namakkal, Tamil Nadu, India
            </div>

            <div className="bg-pink-600/40 px-6 py-4 rounded-2xl">
              📧 ravideepika200519@gmail.com
            </div>

            <div className="bg-blue-700/30 px-6 py-4 rounded-2xl">
              📞 +91 7358586212
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="grid md:grid-cols-3">
          
          {/* Left Side */}
          <aside className="bg-[#eef3fb] p-8">
            
            {/* Skills */}
            <section>
              <h2 className="text-5xl font-bold text-blue-900 mb-6">
                Skills
              </h2>

              <div className="space-y-4">
                {skills.map((skill) => (
                  <div
                    key={skill}
                    className="bg-gradient-to-r from-blue-700 to-blue-500 text-white px-5 py-4 rounded-2xl font-semibold shadow-lg"
                  >
                    {skill}
                  </div>
                ))}
              </div>
            </section>

            {/* Education */}
            <section className="mt-16">
              <h2 className="text-5xl font-bold text-pink-800 mb-6">
                Education
              </h2>

              <div className="bg-white rounded-2xl p-5 shadow">
                <h3 className="text-xl font-bold text-gray-800">
                  Diploma in Computer Science
                </h3>

                <p className="text-gray-600 mt-2">
                  2024 - 2027
                </p>
              </div>
            </section>

            {/* Languages */}
            <section className="mt-16">
              <h2 className="text-5xl font-bold text-blue-900 mb-6">
                Languages
              </h2>

              <div className="bg-white rounded-2xl p-5 shadow space-y-2">
                <p>✅ Tamil</p>
                <p>✅ English</p>
              </div>
            </section>
          </aside>

          {/* Right Side */}
          <section className="md:col-span-2 p-10 bg-[#f8f8f8]">
            
            {/* Profile */}
            <section>
              <h2 className="text-6xl font-bold text-blue-900 mb-6">
                Profile
              </h2>

              <div className="bg-[#eef3fb] rounded-3xl p-8 shadow">
                <p className="text-gray-700 leading-10 text-lg">
                  Passionate student and aspiring full-stack developer with
                  knowledge in Next.js, React.js, Tailwind CSS, and modern
                  web application development. Interested in building
                  responsive websites and learning advanced technologies.
                </p>
              </div>
            </section>

            {/* Experience */}
            <section className="mt-16">
              <h2 className="text-6xl font-bold text-blue-900 mb-6">
                Experience
              </h2>

              <div className="bg-[#eef3fb] rounded-3xl p-8 shadow">
                <h3 className="text-4xl font-bold text-slate-900">
                  Next JS Developer
                </h3>

                <p className="text-pink-700 font-semibold mt-3 text-lg">
                  Internship
                </p>

                <ul className="list-disc ml-8 mt-6 space-y-4 text-gray-700 text-lg">
                  <li>
                    Built responsive web applications using Next.js.
                  </li>

                  <li>
                    Developed e-commerce and portfolio websites.
                  </li>

                  <li>
                    Learned Tailwind CSS and frontend concepts.
                  </li>
                </ul>
              </div>
            </section>

            {/* Projects */}
            <section className="mt-16">
              <h2 className="text-6xl font-bold text-blue-900 mb-6">
                Projects
              </h2>

              <div className="grid md:grid-cols-2 gap-6">
                {projects.map((project) => (
                  <div
                    key={project.title}
                    className="bg-[#eef3fb] rounded-3xl p-6 shadow hover:shadow-2xl transition"
                  >
                    <h3 className="text-2xl font-bold text-slate-900">
                      {project.title}
                    </h3>

                    <p className="text-gray-700 mt-4 leading-8">
                      {project.desc}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </section>
        </div>
      </div>
    </main>
  );
}
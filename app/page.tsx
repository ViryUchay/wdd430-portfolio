const projects = [
  {
    title: "E-Commerce Dashboard",
    description: "A full-stack Next.js app for managing products.",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    link: "https://github.com/ViryUchay/wdd430-portfolio", // Update this!
  },
  {
    title: "Weather Application",
    description: "A React app that fetches and displays weather data.",
    technologies: ["React", "JavaScript", "CSS"],
    link: "https://github.com/ViryUchay/wdd430-portfolio", // Update this!
  },
];

export default function Home() {
  return (
    <main className="container mx-auto px-4 py-12">
      <section className="text-center py-12">
        <h1 className="text-4xl font-bold mb-4">My Portfolio</h1>
        <p className="text-lg text-gray-700">
          I&apos;m a full-stack developer learning Next.js and React. Here are some
          of my recent projects.
        </p>
      </section>
      <section className="grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <article key={project.title} className="rounded-lg border p-6">
            <h2 className="mb-2 text-xl font-semibold">{project.title}</h2>
            <p className="mb-4 text-gray-700">{project.description}</p>
            <p className="mb-4 text-sm text-gray-600">
              {project.technologies.join(" · ")}
            </p>
            <a
              href={project.link}
              className="text-blue-600 hover:underline"
              target="_blank"
              rel="noreferrer"
            >
              View project
            </a>
          </article>
        ))}
      </section>
    </main>
  );
}
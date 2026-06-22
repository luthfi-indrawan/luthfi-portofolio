export const skillCategories = [
  {
    name: "Frontend",
    icon: "🖥️",
    skills: [
      {
        name: "React",
        level: 3,
        years: "1+ years",
        description: "Hooks, Context, Redux",
      },
      {
        name: "TypeScript",
        level: 3,
        years: "1+ years",
        description: "Type-safe applications, generics",
      },
      {
        name: "Tailwind CSS",
        level: 4,
        years: "3+ years",
        description: "Custom design systems, animations",
      },
      {
        name: "Remotion",
        level: 3,
        years: "1+ year",
        description: "Programmatic video generation",
      },
    ],
  },
  {
    name: "Backend",
    icon: "⚙️",
    skills: [
      {
        name: "Node.js",
        level: 4,
        years: "2+ years",
        description: "Express, Fastify, REST APIs",
      },
      {
        name: "PostgreSQL",
        level: 4,
        years: "2+ years",
        description: "Complex queries, optimization",
      },
      {
        name: "Golang",
        level: 5,
        years: "3+ years",
        description:
          "GIN http server, API, CRUD, Deep Bussines Logic, Auth, Notification",
      },
      {
        name: "Redis",
        level: 3,
        years: "1 years",
        description: "Caching, sessions, pub/sub",
      },
    ],
  },
  {
    name: "Tools & DevOps",
    icon: "🛠️",
    skills: [
      {
        name: "Git",
        level: 5,
        years: "3+ years",
        description: "Advanced workflows",
      },
      {
        name: "Docker",
        level: 3,
        years: "1 years",
        description: "Containerization, compose",
      },
    ],
  },
];

export const getStarRating = (level) =>
  "★".repeat(level) + "☆".repeat(5 - level);

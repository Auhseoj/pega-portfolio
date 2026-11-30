export default function Projects() {
    const draftProjects = [
        {
            id: 1,
            title: "Project One: Student Task Tracker",
            description: "A simple web app for organizing daily coursework and deadlines.",
            image: "https://placehold.co"
        },
        {
            id: 2,
            title: "Project Two: Campus Event Board",
            description: "An interactive bulletin board showcasing upcoming college activities.",
            image: "https://placehold.co"
        },
        {
            id: 3,
            title: "Project Three: Weather Dashboard",
            description: "A lightweight interface displaying real-time local weather forecasts.",
            image: "https://placehold.co"
        }
    ];

    return (
        <section>
            <h2>My Projects</h2>
            <div>
                {draftProjects.map((project) => (
                    <article key={project.id} style={{ marginBottom: '20px' }}>
                        <img src={project.image} alt={project.title} />
                        <h3>{project.title}</h3>
                        <p>{project.description}</p>
                    </article>
                ))}
            </div>
        </section>
    );
}

import type {ProjectSummary} from "../types/project";

interface ProjectListProps {
    projects: ProjectSummary[];
}

function ProjectList({projects}: ProjectListProps) {
    if (projects.length === 0) {
        return <p>No projects yet</p>
    }
    return (
        <section>
            {projects.map((project) => (
                <article key={project.slug}>
                    <h2>{project.title}</h2>
                    <p>{project.summary}</p>

                    <ul className="skills">
                        {project.skills.map((skill) => (
                            <li key={skill}>{skill}</li>
                        ))}
                    </ul>
                </article>
            ))}

        </section>
    )
}

export default ProjectList;
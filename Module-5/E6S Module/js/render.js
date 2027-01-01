
import { validateProject } from "./utils.js";

export function renderProjects(projects) {

    const projectList = document.getElementById("project-list");

    projectList.innerHTML = "";

    if (projects.length === 0) {
        projectList.textContent = "No projects available.";
        return;
    }

    projects.forEach(project => {

        if (!validateProject(project)) {
            return;
        }

        const card = document.createElement("div");
        card.className = "project-card";

        const title = document.createElement("h3");
        title.textContent = project.title;

        const description = document.createElement("p");
        description.textContent = project.description;

        const link = document.createElement("a");
        link.textContent = "View Project";
        link.href = project.link;
        link.target = "_blank";
        link.rel = "noopener noreferrer";

        card.appendChild(title);
        card.appendChild(description);
        card.appendChild(link);

        projectList.appendChild(card);

    });
}

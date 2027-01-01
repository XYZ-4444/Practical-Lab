
export function getProjectCount(projects) {
    return projects.length;
}

export function getProjectById(projects, id) {
    return projects.find(project => project.id === id);
}

export function validateProject(project) {
    return (
        project.title &&
        project.description &&
        project.link
    );
}

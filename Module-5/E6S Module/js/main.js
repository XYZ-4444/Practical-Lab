
import { projects } from "./data.js";

import { renderProjects } from "./render.js";

import {
    getProjectCount,
    getProjectById
} from "./utils.js";

// Display all projects
renderProjects(projects);

// Get total project count
const total = getProjectCount(projects);

console.log("Total Projects:", total);

// Find project by ID
const project = getProjectById(projects, 1);

console.log("First Project:", project);

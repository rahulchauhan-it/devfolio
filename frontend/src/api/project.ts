import type {Page, ProjectSummary} from "../types/project";

const BASE_URL = import.meta.env.VITE_API_BASE_URL;

export async function fetchProjects(
    signal?: AbortSignal,
): Promise<Page<ProjectSummary>> {
    const response = await fetch(`${BASE_URL}/api/v1/projects`, {signal});

    if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
    }
    return response.json();
}

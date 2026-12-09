import type {Page, ProjectSummary} from "../types/project";
import {isAbortError} from "./errors";

const BASE_URL = import.meta.env.VITE_API_BASE_URL;

export async function fetchProjects(
    signal?: AbortSignal,
): Promise<Page<ProjectSummary>> {
    let response: Response;
    try {
        response = await fetch(`${BASE_URL}/api/v1/projects`, {signal});
    } catch (err: unknown) {
        if (isAbortError(err)) {
            throw err;
        }
        console.error("Failed to reach the API", err);
        throw new Error("Could not reach the server. Please try again in a moment.", {
            cause: err,
        });
    }

    if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
    }
    return response.json();
}

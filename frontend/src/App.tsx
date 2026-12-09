import {useState, useEffect} from "react";
import {fetchProjects} from "./api/project";
import type {LoadState} from "./types/loadState";
import type {Page, ProjectSummary} from "./types/project";
import ProjectList from "./components/ProjectList";
import {isAbortError} from "./api/errors.ts";

function App() {
    const [state, setState] = useState<LoadState<Page<ProjectSummary>>>({
        status: "loading",
    });

    useEffect(() => {
        const controller = new AbortController();

        fetchProjects(controller.signal)
            .then((page) => {
                setState({
                    status: "success",
                    data: page,
                });
            })
            .catch((err: unknown) => {
                if (isAbortError(err)) {
                    return;
                }

                setState({
                    status: "error",
                    error: err instanceof Error ? err.message : "Something went wrong while loading projects.",
                });
            });
        return () => controller.abort();
    }, []);

    return (
        <main>
            <h1>DevFolio</h1>
            {state.status === "loading" && <p>Waking up the server, this can take up to 2 minutes on the free tier</p>}
            {state.status === "error" && <p>Error: {state.error}</p>}
            {state.status === "success" && (<ProjectList projects={state.data.items}/>
            )}
        </main>
    );
}

export default App;
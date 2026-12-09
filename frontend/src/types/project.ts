export interface Page<T> {
    items: T[];
    page: number;
    size: number;
    totalElements: number;
    totalPages: number;
}

export interface ProjectSummary {
    slug: string;
    title: string;
    summary: string;
    coverImageUrl: string | null;
    featured: boolean;
    startedOn: string | null;
    skills: string[];
}
export class AnalysisDto {
    title: string = "";
    content: string = "";
    type: string = "";
}

export type issueDto = {
    title: string;
    description: string;
    suggestion: string;
    severity: string;
}
export type optimizationDto = {
    theme: string;
    description: string;
}
export type questionnaireDto = {
    id: string;
    title: string;
    content: string;
    type: string;
    analysis: {
        issues: issueDto[],
        optimizations: optimizationDto[],
        score: number;
        score_reason: string;
    }
}
import { AnalysisDto } from "@/dto/common.dto";
import { HttpMethod, request } from "./base";

const url = "/common/";

export const analysis = (data: AnalysisDto) =>
    request({
        url: url + "analysis",
        method: HttpMethod.POST,
        data
    });

export const getQuestionnaire = (id: string) =>
    request({
        url: url + "getQuestionnaire/" + id
    });
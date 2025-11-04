import { isEmpty } from "@/utils/tools";
import { message } from "ant-design-vue";
import axios from "axios";
export const apiurl = import.meta.env.VITE_BASE_URL;
export const socketurl = import.meta.env.VITE_SOCKET_URL;
export const websiteId = import.meta.env.VITE_WEBSITE_ID;
export enum HttpMethod {
    GET = "GET",
    POST = "POST",
    PUT = "PUT",
    DELETE = "DELETE",
    PATCH = "PATCH"
}
export const request = async ({ url = "", data = {}, method = HttpMethod.GET }): Promise<any> => {
    const token = localStorage.getItem("token");
    const Authorization = isEmpty(token) ? null : `Bearer ${token}`;

    return new Promise((resolve, reject) => {
        axios({
            method,
            url: apiurl + url,
            data: method == HttpMethod.PUT || method == HttpMethod.PATCH || method == HttpMethod.POST ? data : {},
            params: method == HttpMethod.GET ? data : {},
            headers: {
                "Content-Type": "application/json",
                Authorization: Authorization
            }
        })
            .then((res) => {
                resolve(res.data);
            })
            .catch((res) => {
                const response = res.response;
                const messagestr = response.data.message;
                if (response.status === 400) {
                    //message.error(messagestr);
                    reject(messagestr);
                }
                if (response.status === 403) {
                    //message.error(messagestr);
                    reject(403);
                }
                if (response.status === 404) {
                    message.error(messagestr);
                    reject(404);
                }
                if (response.status === 401) {
                    //message.error(messagestr);
                    reject(401);
                }
            });
    });
};

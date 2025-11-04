import { defineStore } from "pinia";
import { Socket } from "socket.io-client";
import io from "socket.io-client";
import { socketurl } from "../api/base";
export const useUserInfoStore = defineStore("userInfo", {
    state: () => ({
        socket: {} as Socket,
        payment: {} as any
    }),
    actions: {
        connect() {
            const token = localStorage.getItem("token");
            this.socket = io(socketurl, {
                transports: ["websocket"],
                auth: {
                    token: token
                }
            });
        },
        disconnect() {
            this.socket.disconnect();
        }
    }
});

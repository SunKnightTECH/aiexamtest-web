import { createApp } from "vue";
import "ant-design-vue/dist/reset.css";
import "./tailwind.css";
import App from "./App.vue";
import store from "./store";
import router from "./router";
import "@/assets/css/font.css";
import "@/style.css";

const app = createApp(App);
app.use(store);
app.use(router);
app.mount("#app");

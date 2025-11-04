import { createRouter, createWebHistory, RouteRecordRaw } from "vue-router";
const routes: RouteRecordRaw[] = [
    { path: "/", component: () => import("@/pages/index.vue") },
    { path: "/result/:id", component: () => import("@/pages/result.vue") },
];
const router = createRouter({
    routes,
    history: createWebHistory()
});
router.beforeEach((to, from, next) => {
    next();
});
export default router;

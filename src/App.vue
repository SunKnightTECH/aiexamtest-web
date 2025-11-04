<template>
    <ConfigProvider>
        <router-view></router-view>
    </ConfigProvider>
</template>
<script setup lang="ts">
import { ConfigProvider } from "ant-design-vue";
import { onMounted } from "vue";
onMounted(() => {
    const env = import.meta.env.VITE_ENV;
    if (env === "production") {
        const devtools = {
            isOpen: false,
            orientation: undefined
        };
        const threshold = 160;
        const emitEvent = (isOpen: any, orientation: any) => {
            window.dispatchEvent(
                new CustomEvent("devtoolschange", {
                    detail: {
                        isOpen,
                        orientation
                    }
                })
            );
        };
        const checkDevTools = () => {
            const widthThreshold = window.outerWidth - window.innerWidth > threshold;
            const heightThreshold = window.outerHeight - window.innerHeight > threshold;
            const orientation = widthThreshold ? "vertical" : "horizontal";
            if (
                !(heightThreshold && widthThreshold) &&
                (((window as any).Firebug &&
                    (window as any).Firebug.chrome &&
                    (window as any).Firebug.chrome.isInitialized) ||
                    widthThreshold ||
                    heightThreshold)
            ) {
                if (!devtools.isOpen || devtools.orientation !== orientation) {
                    emitEvent(true, orientation);
                    devtools.isOpen = true;
                    (devtools as any).orientation = orientation;
                }
                debugger;
            } else {
                if (devtools.isOpen) {
                    emitEvent(false, undefined);
                    devtools.isOpen = false;
                    devtools.orientation = undefined;
                }
            }
        };
        setInterval(checkDevTools, 500);
        window.addEventListener("keydown", (e) => {
            if (e.key === "F12" || (e.ctrlKey && e.shiftKey && e.key === "I")) {
                e.preventDefault();
                return false;
            }
        });
    }
});
</script>
<style lang="scss">
* {
    padding: 0px;
    margin: 0px;
}
</style>

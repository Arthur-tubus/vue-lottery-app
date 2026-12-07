import { createPinia } from "pinia";
import { createApp } from "vue";
import App from "./App.vue";
import { configureHttpAuth } from "./api/http-client";
import router from "./router";
import { useAuthStore } from "./stores/auth";
import "./styles/main.scss";

const pinia = createPinia();
const app = createApp(App).use(pinia).use(router);

// Зв'язуємо HTTP-клієнт зі стором: клієнт не знає про Pinia напряму
const auth = useAuthStore(pinia);
configureHttpAuth({
  getAccessToken: () => auth.accessToken,
  refreshAccessToken: () => auth.refreshSession(),
});

app.mount("#app");

<script setup lang="ts">
import { toTypedSchema } from "@vee-validate/yup";
import { useForm } from "vee-validate";
import { computed, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import * as yup from "yup";
import BaseButton from "@/components/BaseButton.vue";
import BaseInput from "@/components/BaseInput.vue";
import { useAuthStore } from "@/stores/auth";

const auth = useAuthStore();
const route = useRoute();
const router = useRouter();

const schema = toTypedSchema(
  yup.object({
    username: yup.string().trim().required("Username is required"),
    password: yup
      .string()
      .required("Password is required")
      .min(6, "Password must be at least 6 characters"),
  }),
);

const { defineField, errors, handleSubmit, validateField } = useForm({ validationSchema: schema });

// Поле як рядок без undefined. Після першої помилки воно перевіряється при кожному введенні
function useStringField(name: "username" | "password") {
  const [model] = defineField(name, (state) => ({
    validateOnModelUpdate: state.errors.length > 0,
  }));
  return computed({
    get: () => model.value ?? "",
    set: (value: string) => {
      model.value = value;
    },
  });
}

const username = useStringField("username");
const password = useStringField("password");

// Дозволяємо лише внутрішні шляхи, щоб redirect не вів на сторонні сайти
const redirectTarget = computed(() => {
  const redirect = route.query.redirect;
  return typeof redirect === "string" && redirect.startsWith("/") && !redirect.startsWith("//")
    ? redirect
    : "/users";
});

const onSubmit = handleSubmit(async (values) => {
  const isLoggedIn = await auth.login(values);
  if (isLoggedIn) await router.push(redirectTarget.value);
});

onMounted(() => auth.clearError());
</script>

<template>
  <section class="card card-body">
    <h1 class="h4 mb-3">Login</h1>
    <form novalidate @submit.prevent="onSubmit">
      <BaseInput
        v-model="username"
        label="Username"
        placeholder="Enter username"
        :error="errors.username"
        @blur="validateField('username')"
      />
      <BaseInput
        v-model="password"
        label="Password"
        type="password"
        placeholder="Enter password"
        :error="errors.password"
        @blur="validateField('password')"
      />
      <p v-if="auth.error" class="text-danger small" role="alert">{{ auth.error }}</p>
      <div class="d-flex align-items-center justify-content-between gap-3">
        <span class="text-body-tertiary small">Test account: emilys / emilyspass</span>
        <BaseButton type="submit" :disabled="auth.isLoading">{{
          auth.isLoading ? "Signing in…" : "Login"
        }}</BaseButton>
      </div>
    </form>
  </section>
</template>

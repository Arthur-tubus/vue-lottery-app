import { defineStore } from "pinia";
import { computed, ref } from "vue";
import { ServiceProvider } from "@/services/service-provider";
import type { AuthUser, LoginCredentials } from "@/types/auth";

const STORAGE_KEY = "auth";

interface StoredAuth {
  accessToken: string;
  refreshToken: string;
  user: AuthUser;
}

function loadStored(): StoredAuth | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as StoredAuth) : null;
  } catch {
    return null;
  }
}

export const useAuthStore = defineStore("auth", () => {
  const stored = loadStored();
  const accessToken = ref<string | null>(stored?.accessToken ?? null);
  const refreshToken = ref<string | null>(stored?.refreshToken ?? null);
  const user = ref<AuthUser | null>(stored?.user ?? null);
  const isLoading = ref(false);
  const error = ref<string | null>(null);

  const isAuthenticated = computed(() => accessToken.value !== null);

  function persist(): void {
    if (accessToken.value && refreshToken.value && user.value) {
      const data: StoredAuth = {
        accessToken: accessToken.value,
        refreshToken: refreshToken.value,
        user: user.value,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
  }

  async function login(credentials: LoginCredentials): Promise<boolean> {
    isLoading.value = true;
    error.value = null;
    try {
      const {
        accessToken: access,
        refreshToken: refresh,
        ...profile
      } = await ServiceProvider.auth.login(credentials);
      accessToken.value = access;
      refreshToken.value = refresh;
      user.value = profile;
      persist();
      return true;
    } catch (e) {
      error.value = e instanceof Error ? e.message : "Login failed";
      return false;
    } finally {
      isLoading.value = false;
    }
  }

  function logout(): void {
    accessToken.value = null;
    refreshToken.value = null;
    user.value = null;
    persist();
  }

  async function refreshSession(): Promise<string | null> {
    if (!refreshToken.value) {
      logout();
      return null;
    }
    try {
      const tokens = await ServiceProvider.auth.refresh(refreshToken.value);
      accessToken.value = tokens.accessToken;
      refreshToken.value = tokens.refreshToken;
      persist();
      return tokens.accessToken;
    } catch {
      // refresh-токен теж недійсний: вихід, щоб guard відправив на /login
      logout();
      return null;
    }
  }

  function clearError(): void {
    error.value = null;
  }

  return {
    accessToken,
    refreshToken,
    user,
    isLoading,
    error,
    isAuthenticated,
    login,
    logout,
    refreshSession,
    clearError,
  };
});
